import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { Api, AppConfig, JwtOptions } from 'src/libs/types/app.config.type';
import { ApiAuthResponse, AppToken, UserRoles } from 'src/libs/types';
import ms from 'ms';
import helpers from 'src/core/helpers';
import { ProxyService } from 'src/app/fetch/service/proxy/proxy.service';
import { FetchService } from 'src/app/fetch/service/fetch/fetch.service';
import { InjectRepository } from '@nestjs/typeorm';
import { User, Token, Role } from 'src/database/entities';
import { Repository } from 'typeorm';
import { errorAttempts, connectionErrorMessages, connectionErrorStatusCodes } from 'src/app/fetch/constants';
import { LogService } from 'src/app/logger/service/log/log.service';

@Injectable()
export class AuthorizationService {
  private readonly expiresIn: string;
  private readonly secret: string;
  private proxyAttempts = errorAttempts.proxy.attempts;
  private unknownApiReason = errorAttempts.unknownApiReason.attempts;
  private credentials: Api['auth'];
  private url: Api['url'];

  constructor(
    @InjectRepository(User) private readonly userRepository: Repository<User>,
    @InjectRepository(Token) private readonly tokenRepository: Repository<Token>,
    @InjectRepository(Role) private readonly roleRepository: Repository<Role>,
    private readonly configService: ConfigService<AppConfig>,
    private readonly jwtService: JwtService,
    private readonly proxyService: ProxyService,
    private readonly fetchService: FetchService,
    private readonly loggerService: LogService,
  ) {
    this.expiresIn = this.configService.get<JwtOptions>('jwtOptions').expiresIn;
    this.secret = this.configService.get<JwtOptions>('jwtOptions').secret;
    this.credentials = this.configService.get<Api>('api').auth;
    this.url = this.configService.get<Api>('api').url;
  }

  async getAppToken(username: string): Promise<AppToken> {
    const token = await this.jwtService.signAsync(
      { username },
      {
        secret: this.secret,
        expiresIn: this.expiresIn,
      },
    );

    return { token, expiresAt: ms(this.expiresIn) };
  }

  checkTokenExpiration(updatedAt: Date, expiresIn: number): boolean {
    const currentTime = new Date().getTime();
    const tokenCreatedTime = new Date(updatedAt).getTime();
    const tokenExpiresTime = tokenCreatedTime + expiresIn * 1000;
    return currentTime < tokenExpiresTime;
  }

  async refreshSeaLineApiToken() {
    const seaLineApiUser = await this.userRepository.findOne({
      where: { username: this.credentials.clientId, role: { value: UserRoles.YANG_MING_API } },
      relations: { role: true, token: true },
    });

    const token = await this.seaLineApiAuth();

    if (token?.access_token) {
      return await this.tokenRepository.save({
        id: seaLineApiUser.token.id,
        token: token.access_token,
        expiresAt: token?.expires_in,
      });
    } else {
      throw new Error(helpers.textPrettify({ token, message: 'Can not get api token' }));
    }
  }

  async saveSeaLineApiUser() {
    try {
      const seaLineApiUser = await this.userRepository.findOne({
        where: { role: { value: UserRoles.YANG_MING_API }, username: this.credentials.clientId },
        relations: { token: true, role: true },
      });

      if (seaLineApiUser) return seaLineApiUser;

      const token = await this.seaLineApiAuth();

      if (token?.access_token && token?.expires_in) {
        const role = await this.roleRepository.findOne({ where: { value: UserRoles.YANG_MING_API } });

        const seaLineApiUserInstance = await this.userRepository.create({
          role,
          username: this.credentials.clientId,
          password: this.credentials.clientSecret,
          token: {
            token: token.access_token,
            expiresAt: token.expires_in,
          },
        });

        return this.userRepository.save(seaLineApiUserInstance);
      } else {
        throw { token, message: 'Can not get api token' };
      }
    } catch (error) {
      this.loggerService.error(error, null, 'Save sea line api user error');
    }
  }

  private async seaLineApiAuth(): Promise<ApiAuthResponse> {
    const { host, port, login, password, id } = await this.proxyService.getProxy();

    try {
      const form = {
        grant_type: 'client_credentials',
        client_id: this.credentials.clientId,
        client_secret: this.credentials.clientSecret,
      };
      const formUrl = helpers.convertObjectToParams(form);

      const headers = {
        'Content-Type': 'application/x-www-form-urlencoded',
        Host: 'oauth.yangming.com',
        Connection: 'Keep-Alive',
        'Accept-Encoding': 'gzip',
        'User-Agent': 'okhttp/4.9.0',
        Pragma: 'no-cache',
        'Cache-Control': 'no-cache',
      };

      return await this.fetchService.fetch<ApiAuthResponse>(
        this.url.authUrl,
        {
          headers,
          body: formUrl,
          method: 'POST',
        },
        {
          host,
          port,
          login,
          password,
        },
      );
    } catch (error) {
      await helpers.sleep(15000);

      const isMatchConnectionErrCode = helpers.isSomeIncludes(error?.code, connectionErrorMessages);
      const isMatchConnectionErrMessage = helpers.isSomeIncludes(error?.message, connectionErrorMessages);
      const statusCode = helpers.extractStatusCode(error);
      const isMatchConnectionErrStatusCode = helpers.isSomeIncludes(statusCode, connectionErrorStatusCodes);

      if (isMatchConnectionErrCode || isMatchConnectionErrMessage || isMatchConnectionErrStatusCode) {
        if (!this.proxyAttempts) {
          this.proxyAttempts = errorAttempts.proxy.attempts;
          await this.proxyService.setInactive(id);
          throw error;
        }

        --this.proxyAttempts;

        return this.seaLineApiAuth();
      }

      if (error?.response?.status === 400 || error?.response?.status === 403) {
        await helpers.sleep(60000);

        if (!this.unknownApiReason) {
          this.unknownApiReason = errorAttempts.unknownApiReason.attempts;
          throw error;
        }

        --this.unknownApiReason;

        return this.seaLineApiAuth();
      }

      throw error;
    }
  }
}
