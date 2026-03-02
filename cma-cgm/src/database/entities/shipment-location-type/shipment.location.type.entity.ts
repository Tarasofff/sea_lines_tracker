import { Column, Entity, Index, OneToMany } from 'typeorm';
import { EntityInit } from '../entity-init/entity.init';
import { TrackingEvent } from '../tracking-event/tracking.event.entity';

@Entity('shipment_location_type')
export class ShipmentLocationType extends EntityInit {
  @Index({ unique: true })
  @Column({ nullable: false, type: 'varchar' })
  value: string;

  @OneToMany(() => TrackingEvent, (event) => event.shipmentLocationType)
  event: TrackingEvent[];
}
