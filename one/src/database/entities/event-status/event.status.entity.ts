import { Column, Entity, Index, OneToMany } from 'typeorm';
import { EntityInit } from '../entity-init/entity.init';
import { CargoTrackingDetails } from '../cargo-tracking-details/cargo.tracking.details.entity';

export enum EventStatuses {
  A = 'actual',
  E = 'estimated',
}

export type EventStatusValue = (typeof EventStatuses)[keyof typeof EventStatuses];

@Entity('event_status')
export class EventStatus extends EntityInit {
  @Index({ unique: true })
  @Column({ nullable: false, type: 'varchar' })
  value: EventStatusValue;

  @OneToMany(() => CargoTrackingDetails, (cargoTrackingDetails) => cargoTrackingDetails.eventStatus)
  cargoTrackingDetails: CargoTrackingDetails[];
}
