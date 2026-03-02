import { AuthController } from './controller/authorization.controller';
import { AuthorizationService } from './service/authorization.service';
import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { JwtModule } from '@nestjs/jwt';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Role, Token, User } from 'src/database/entities';
import { AppConfig, JwtOptions } from 'src/libs/types';
import { FetchModule } from '../fetch/fetch.module';
import { LoggerModule } from '../logger/logger.module';

@Module({
  imports: [
    FetchModule,
    LoggerModule,
    TypeOrmModule.forFeature([User, Token, Role]),
    JwtModule.registerAsync({
      imports: [ConfigModule],
      useFactory: (configService: ConfigService<AppConfig>) => ({
        global: true,
        secret: configService.get<JwtOptions>('jwtOptions').secret,
        signOptions: { expiresIn: configService.get<JwtOptions>('jwtOptions').expiresIn },
      }),
      inject: [ConfigService],
    }),
  ],
  controllers: [AuthController],
  providers: [AuthorizationService],
  exports: [AuthorizationService, JwtModule],
})
export class AuthorizationModule {}
