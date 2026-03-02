import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { AppConfig, JwtOptions } from 'src/libs/types/app.config.type';
import { Token } from 'src/libs/types';
import ms from 'ms';

@Injectable()
export class AuthorizationService {
  private readonly expiresIn: string;
  private readonly secret: string;

  constructor(
    private readonly configService: ConfigService<AppConfig>,
    private readonly jwtService: JwtService,
  ) {
    this.expiresIn = this.configService.get<JwtOptions>('jwtOptions').expiresIn;
    this.secret = this.configService.get<JwtOptions>('jwtOptions').secret;
  }

  async getToken(username: string): Promise<Token> {
    const token = await this.jwtService.signAsync(
      { username },
      {
        secret: this.secret,
        expiresIn: this.expiresIn,
      },
    );

    return { token, expiresAt: ms(this.expiresIn) };
  }
}
