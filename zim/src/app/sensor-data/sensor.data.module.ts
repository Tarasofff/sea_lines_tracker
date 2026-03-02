import { Module } from '@nestjs/common';
import { SensorDataService } from './service/sensor/sensor.data.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Cookie, DeviceFingerPrint } from 'src/database/entities';
import { LoggerModule } from '../logger/logger.module';
import { ConfigModule } from '@nestjs/config';
import { CookieService } from './service/cookie/cookie.service';
import { FetchModule } from '../fetch/fetch.module';

@Module({
  imports: [TypeOrmModule.forFeature([DeviceFingerPrint, Cookie]), LoggerModule, ConfigModule, FetchModule],
  providers: [SensorDataService, CookieService],
  exports: [SensorDataService, CookieService],
})
export class SensorDataModule {}
