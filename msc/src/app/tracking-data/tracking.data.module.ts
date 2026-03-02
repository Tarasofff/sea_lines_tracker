import { Module } from '@nestjs/common';
import { TrackingDataApiService } from './service/api/tracking.data.api.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { BillOfLading, Booking, Container, Event, IntermediaryPortCalls } from '../../database/entities';
import { FetchModule } from '../fetch/fetch.module';
import { LoggerModule } from '../logger/logger.module';
import { TrackingDataService } from './service/tracking-data/tracking.data.service';
import { Task } from 'src/database/entities/task/task.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([BillOfLading, Booking, Container, Event, IntermediaryPortCalls, Task]),
    FetchModule,
    LoggerModule,
  ],
  providers: [TrackingDataApiService, TrackingDataService],
  exports: [TrackingDataApiService, TrackingDataService],
})
export class TrackingDataModule {}
