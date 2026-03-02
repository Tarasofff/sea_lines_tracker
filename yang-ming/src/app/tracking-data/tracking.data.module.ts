import { Module } from '@nestjs/common';
import { TrackingDataApiService } from './service/api/tracking.data.api.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import {
  RoutingStage,
  RoutingStatus,
  Task,
  Terminal,
  TerminalType,
  TerminalTypeTerminalName,
  Token,
  TrackingData,
  Vessel,
} from 'src/database/entities';
import { TrackingDataService } from './service/tracking-data/tracking.data.service';
import { FetchModule } from '../fetch/fetch.module';
import { LoggerModule } from '../logger/logger.module';
import { AuthorizationModule } from '../authorization/authorization.module';
import { TrackingDataLibService } from './service/tracking-data-lib/tracking.data.lib.service';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Task,
      Token,
      TrackingData,
      Vessel,
      TerminalType,
      Terminal,
      TerminalTypeTerminalName,
      RoutingStage,
      RoutingStatus,
    ]),
    FetchModule,
    LoggerModule,
    AuthorizationModule,
  ],
  providers: [TrackingDataApiService, TrackingDataService, TrackingDataLibService],
  exports: [TrackingDataApiService, TrackingDataService],
})
export class TrackingDataModule {}
