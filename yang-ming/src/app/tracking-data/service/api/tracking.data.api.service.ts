import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import helpers from 'src/core/helpers';
import { Api, ApiError, AppConfig, UserRoles } from 'src/libs/types';
import crypto from 'crypto';
import { format } from 'date-fns';
import { FetchService } from 'src/app/fetch/service/fetch/fetch.service';
import { ProxyService } from 'src/app/fetch/service/proxy/proxy.service';
import { connectionErrorMessages, connectionErrorStatusCodes, errorAttempts } from '../../../fetch/constants';
import { InjectRepository } from '@nestjs/typeorm';
import { Token } from 'src/database/entities';
import { Repository } from 'typeorm';
import { AuthorizationService } from 'src/app/authorization/service/authorization.service';

@Injectable()
export class TrackingDataApiService {
  private url: Api['url'];
  private searchSecretKey: string;
  private proxyAttempts = errorAttempts.proxy.attempts;
  private unknownApiReason = errorAttempts.unknownApiReason.attempts;

  constructor(
    @InjectRepository(Token) private readonly tokenRepository: Repository<Token>,
    private readonly configService: ConfigService<AppConfig>,
    private readonly fetchService: FetchService,
    private readonly proxyService: ProxyService,
    private readonly authService: AuthorizationService,
  ) {
    this.url = this.configService.get<Api>('api').url;
    this.searchSecretKey = this.configService.get<Api>('api').searchSecretKey;
  }

  private generateIV() {
    const f11903a = ['', 'VN1AN2', 'J3D2C0', 'F1DG0X', 'DJD2I3', 'CV9CN1', 'A2D24M', 'FJD2D3'];
    const f11904b = ['', 'SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];

    const now = new Date();
    const utcDate = new Date(now.toUTCString());
    const dayOfMonth = format(utcDate, 'dd');
    const dayOfWeek = utcDate.getUTCDay() + 1;

    const encodedString = `${dayOfMonth}${f11904b[dayOfWeek]}${f11903a[dayOfWeek]}${f11904b[dayOfWeek]}${dayOfMonth}`;
    return Buffer.from(encodedString);
  }

  private encryptStringAes(str: string) {
    const encodedString = this.generateIV();

    const key = Buffer.from(encodedString.toString('base64'), 'base64');

    const cipher = crypto.createCipheriv('aes-128-cbc', key, key);

    let encryptedString = cipher.update(str, 'utf8', 'base64');
    encryptedString += cipher.final('base64');

    return encryptedString;
  }

  private generateRandom16() {
    return parseInt(Math.random().toString().split('.').at(1)).toString(16).substring(0, 8);
  }

  private getDeviceId() {
    return '45212ec0da544ce8'; // other deviceID yang ming api not accept
    // const deviceId = this.generateRandom16() + this.generateRandom16();
    // if (!Number(deviceId)) {
    //   return deviceId;
    // }
    // return this.getDeviceId();
  }

  async getTrackingData<T>(trackingNumber: string): Promise<T> {
    const token = await this.tokenRepository.findOne({
      where: { user: { role: { value: UserRoles.YANG_MING_API } } },
      relations: { user: { role: true } },
    });

    // const isTokenValid = this.authService.checkTokenExpiration(token.updatedAt, token.expiresAt);
    // if (!isTokenValid) {
    //   await this.authService.refreshSeaLineApiToken();
    //   return this.getTrackingData(trackingNumber);
    // }

    const { host, port, login, password, id } = await this.proxyService.getProxy();

    try {
      const trackPosition = this.encryptStringAes(this.searchSecretKey);
      const trackNo = this.encryptStringAes(trackingNumber);
      const refNo = '';
      const deviceId = this.getDeviceId();

      const body = JSON.stringify({
        refNo,
        deviceID: deviceId,
        trackNo,
        trackPosition,
      });

      const headers = {
        'Content-Type': 'application/json; charset=utf-8',
        Host: 'oauth.yangming.com',
        Connection: 'Keep-Alive',
        'Accept-Encoding': 'gzip',
        'User-Agent': 'okhttp/4.9.0',
        Pragma: 'no-cache',
        'Cache-Control': 'no-cache',
        Authorization: `Bearer ${token.token}`,
      };

      const response = await this.fetchService.fetch<{ data: T } | ApiError>(
        this.url.bookingUrl,
        {
          headers,
          body,
          method: 'POST',
        },
        {
          host,
          port,
          login,
          password,
        },
      );
      if (
        (response as ApiError)?.errorMessage &&
        !(response as ApiError)?.errorMessage?.toLowerCase()?.includes('no data found')
      ) {
        throw response;
      }

      return (response as { data: T })?.data;
    } catch (error) {
      if (error?.response?.status === 401) {
        await this.authService.refreshSeaLineApiToken();
        return this.getTrackingData(trackingNumber);
      }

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

        return this.getTrackingData(trackingNumber);
      }

      if (error?.response?.status === 400 || error?.response?.status === 403) {
        await helpers.sleep(60000);

        if (!this.unknownApiReason) {
          this.unknownApiReason = errorAttempts.unknownApiReason.attempts;
          throw error;
        }

        --this.unknownApiReason;

        return this.getTrackingData(trackingNumber);
      }

      throw error;
    }
  }
}
