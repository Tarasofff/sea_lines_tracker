import { Column, Entity, JoinColumn, ManyToOne, OneToOne } from 'typeorm';
import { Container } from '../container/container.entity';
import { EntityInit } from '../entity-init/entity.init';
import { EventStatus } from '../event-status/event.status.entity';
import { EventType } from '../event-type/event.type.entity';
import { ShipmentLocationType } from '../shipment-location-type/shipment.location.type.entity';
import { Transport } from '../transport/transport.entity';
import { TransportationPhase } from '../transportation-phase/transportation.phase.entity';
import { EventClassifier } from '../event-classifier/event.classifier.entity';

@Entity('tracking_event')
export class TrackingEvent extends EntityInit {
  @Column({ nullable: true, type: 'varchar' })
  date: string;

  @ManyToOne(() => Container, (container) => container.event, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'container_id' })
  container: Container;

  @ManyToOne(() => EventStatus, (eventStatus) => eventStatus.event)
  @JoinColumn({ name: 'event_status_id' })
  eventStatus: EventStatus;

  @OneToOne(() => Transport, (transport) => transport.event, { cascade: true })
  transport: Transport;

  @ManyToOne(() => ShipmentLocationType, (shipmentLocationType) => shipmentLocationType.event)
  @JoinColumn({ name: 'shipment_location_type_id' })
  shipmentLocationType: ShipmentLocationType;

  @ManyToOne(() => TransportationPhase, (transportationPhase) => transportationPhase.event)
  @JoinColumn({ name: 'transportation_phase_id' })
  transportationPhase: TransportationPhase;

  @ManyToOne(() => EventType, (eventType) => eventType.event)
  @JoinColumn({ name: 'event_type_id' })
  eventType: EventType;

  @ManyToOne(() => EventClassifier, (eventClassifier) => eventClassifier.event)
  @JoinColumn({ name: 'event_classifier_id' })
  eventClassifier: EventClassifier;
}
