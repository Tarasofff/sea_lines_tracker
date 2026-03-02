import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TrackingDataApiService } from './service/api/tracking.data.api.service';
import { Booking, Container, Schedule, Task } from 'src/database/entities';
import { FetchModule } from '../fetch/fetch.module';
import { TrackingDataService } from './service/tracking-data/tracking.data.service';
import { LoggerModule } from '../logger/logger.module';

@Module({
  imports: [TypeOrmModule.forFeature([Booking, Container, Schedule, Task]), FetchModule, LoggerModule],
  providers: [TrackingDataApiService, TrackingDataService],
  exports: [TrackingDataApiService, TrackingDataService],
})
export class TrackingDataModule {}
