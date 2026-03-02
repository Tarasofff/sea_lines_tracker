import { Module } from '@nestjs/common';
import { LoggerModule } from 'src/app/logger/logger.module';
import { TrackingDataApiService } from './service/api/tracking.data.api.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TrackingDataService } from './service/tracking-data/tracking.data.service';
import { FetchModule } from '../fetch/fetch.module';
import { CargoTracking, CargoTrackingStatus, EventStatus, Location, Task, Vessel, Yard } from 'src/database/entities';

@Module({
  imports: [
    LoggerModule,
    FetchModule,
    TypeOrmModule.forFeature([EventStatus, CargoTracking, Yard, Location, CargoTrackingStatus, Vessel, Task]),
  ],
  providers: [TrackingDataApiService, TrackingDataService],
  exports: [TrackingDataApiService, TrackingDataService],
})
export class TrackingDataModule {}
