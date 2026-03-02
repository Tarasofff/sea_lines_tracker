import { Module } from '@nestjs/common';
import { LoggerModule } from 'src/app/logger/logger.module';
import { FetchModule } from '../fetch/fetch.module';
import { TrackingDataApiService } from './service/api/tracking.data.api.service';
import { TrackingDataService } from './service/tracking-data/tracking.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { BookingStatus, Location, UserAgent, Vessel, UserAgentCounter } from 'src/database/entities';

@Module({
  imports: [
    LoggerModule,
    FetchModule,
    TypeOrmModule.forFeature([BookingStatus, Location, Vessel, UserAgentCounter, UserAgent]),
  ],
  providers: [TrackingDataApiService, TrackingDataService],
  exports: [TrackingDataService],
})
export class TrackingDataModule {}
