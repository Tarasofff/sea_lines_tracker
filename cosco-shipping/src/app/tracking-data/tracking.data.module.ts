import { Module } from '@nestjs/common';
import { TrackingDataApiService } from './service/api/api.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { BookingService } from './service/booking/booking.service';
import { ContainerService } from './service/container/container.service';
import { Container, Schedule, Booking, Task } from 'src/database/entities';
import { FetchModule } from '../fetch/fetch.module';
import { TrackingDataService } from './service/tracking-data/tracking.data.service';
import { LoggerModule } from '../logger/logger.module';

@Module({
  imports: [FetchModule, LoggerModule, TypeOrmModule.forFeature([Container, Schedule, Booking, Task])],
  providers: [TrackingDataApiService, BookingService, ContainerService, TrackingDataService],
  exports: [TrackingDataApiService, BookingService, ContainerService, TrackingDataService],
})
export class TrackingDataModule {}
