import { Module } from '@nestjs/common';
import { LoggerModule } from 'src/app/logger/logger.module';
import { FetchModule } from '../fetch/fetch.module';
import { TrackingDataApiService } from './service/api/tracking.data.api.service';
import { TrackingDataService } from './service/tracking-data/tracking.data.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SensorDataModule } from '../sensor-data/sensor.data.module';
import {
  ContainerType,
  RoutingStatus,
  Vessel,
  Country,
  Port,
  PortType,
  BlRouteDeliveryType,
} from 'src/database/entities';

@Module({
  imports: [
    LoggerModule,
    FetchModule,
    SensorDataModule,
    TypeOrmModule.forFeature([ContainerType, RoutingStatus, Vessel, Country, Port, PortType, BlRouteDeliveryType]),
  ],
  providers: [TrackingDataApiService, TrackingDataService],
  exports: [TrackingDataService],
})
export class TrackingDataModule {}
