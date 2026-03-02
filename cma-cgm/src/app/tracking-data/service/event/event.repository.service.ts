import { Injectable } from '@nestjs/common';
import {
  Container,
  TrackingEvent,
  EventStatus,
  EventType,
  ShipmentLocationType,
  Task,
  TransportationPhase,
} from 'src/database/entities';
import { ApiResponseEvent } from 'src/libs/types';
import { EntityManager, Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { TransportRepositoryService } from '../transport/transport.repository.service';
import { EventClassifier } from 'src/database/entities/event-classifier/event.classifier.entity';

@Injectable()
export class EventRepositoryService {
  constructor(
    @InjectRepository(EventType) private readonly eventTypeRepository: Repository<EventType>,
    @InjectRepository(EventStatus) private readonly eventStatusRepository: Repository<EventStatus>,
    @InjectRepository(ShipmentLocationType)
    private readonly shipmentLocationTypeRepository: Repository<ShipmentLocationType>,
    @InjectRepository(TransportationPhase)
    private readonly transportationPhaseRepository: Repository<TransportationPhase>,
    private readonly transportRepositoryService: TransportRepositoryService,
    @InjectRepository(EventClassifier) private readonly eventClassifierRepository: Repository<EventClassifier>,
  ) {}

  private async saveEventType(value: string) {
    const type = await this.eventTypeRepository.findOne({ where: { value } });
    if (type) return type;
    return this.eventTypeRepository.save({ value });
  }

  private async saveEventClassifier(value: string) {
    const classifier = await this.eventClassifierRepository.findOne({ where: { value } });
    if (classifier) return classifier;
    return this.eventClassifierRepository.save({ value });
  }

  private async saveEventStatus(value: string) {
    const status = await this.eventStatusRepository.findOne({ where: { value } });
    if (status) return status;
    return this.eventStatusRepository.save({ value });
  }

  private async saveShipmentLocationType(value: string) {
    const type = await this.shipmentLocationTypeRepository.findOne({ where: { value } });
    if (type) return type;
    return this.shipmentLocationTypeRepository.save({ value });
  }

  private async saveTransportationPhase(value: string) {
    const phase = await this.transportationPhaseRepository.findOne({ where: { value } });
    if (phase) return phase;
    return this.transportationPhaseRepository.save({ value });
  }

  async saveEvent(transaction: EntityManager, event: ApiResponseEvent, container: Container) {
    let shipmentLocationType: ShipmentLocationType = null;
    if (event?.carrierSpecificData?.shipmentLocationType) {
      shipmentLocationType = await this.saveShipmentLocationType(event.carrierSpecificData.shipmentLocationType);
    }

    let transportationPhase: TransportationPhase = null;
    if (event?.carrierSpecificData?.transportationPhase) {
      transportationPhase = await this.saveTransportationPhase(event.carrierSpecificData.transportationPhase);
    }

    let date: string = null;
    if (event?.eventDateTime) {
      date = event.eventDateTime;
    }

    const transport = await this.transportRepositoryService.saveTransport(transaction, event.transportCall);
    const eventType = await this.saveEventType(event.eventType);
    const eventStatus = await this.saveEventStatus(event.carrierSpecificData.internalEventLabel);
    const eventClassifier = await this.saveEventClassifier(event.eventClassifierCode);

    return transaction.save(TrackingEvent, {
      date,
      eventType,
      eventStatus,
      shipmentLocationType,
      transportationPhase,
      container,
      transport,
      eventClassifier,
    });
  }

  async saveContainer(transaction: EntityManager, trackingNumber: string, task: Task) {
    const container = await transaction.findOne(Container, {
      where: { task: { id: task.id }, trackingNumber },
    });
    if (container) return container;
    return transaction.save(Container, { task, trackingNumber });
  }
}
