import { Module } from '@nestjs/common';
import { LoggerModule } from 'src/app/logger/logger.module';
import { FetchModule } from '../fetch/fetch.module';
import { TrackingDataApiService } from './service/api/tracking.data.api.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import {
  ContainerRoutingType,
  ContainerTimeIndicatorType,
  Location,
  UserAgent,
  UserAgentCounter,
} from 'src/database/entities';
import { TrackingDataService } from './service/tracking-data/tracking.service';

@Module({
  imports: [
    LoggerModule,
    FetchModule,
    TypeOrmModule.forFeature([UserAgent, UserAgentCounter, Location, ContainerRoutingType, ContainerTimeIndicatorType]),
  ],
  providers: [TrackingDataApiService, TrackingDataService],
  exports: [TrackingDataService],
})
export class TrackingDataModule {}
