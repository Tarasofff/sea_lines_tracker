import { Module } from '@nestjs/common';
import { LoggerModule } from 'src/app/logger/logger.module';
import { TrackingDataApiService } from './service/api/api.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { EventRepositoryService } from './service/event/event.repository.service';
import { FetchModule } from '../fetch/fetch.module';
import {
  TransportMode,
  Location,
  Vessel,
  EventStatus,
  EventType,
  ShipmentLocationType,
  TransportationPhase,
  UserAgent,
  Task,
} from 'src/database/entities';
import { TransportRepositoryService } from './service/transport/transport.repository.service';
import { EventClassifier } from 'src/database/entities/event-classifier/event.classifier.entity';
import { TrackingDataService } from './service/tracking-data/tracking.data.service';

@Module({
  imports: [
    LoggerModule,
    FetchModule,
    TypeOrmModule.forFeature([
      TransportMode,
      Location,
      Vessel,
      EventType,
      EventStatus,
      ShipmentLocationType,
      TransportationPhase,
      UserAgent,
      EventClassifier,
      Task,
    ]),
  ],
  providers: [TrackingDataApiService, EventRepositoryService, TransportRepositoryService, TrackingDataService],
  exports: [TrackingDataApiService, EventRepositoryService, TransportRepositoryService, TrackingDataService],
})
export class TrackingDataModule {}
