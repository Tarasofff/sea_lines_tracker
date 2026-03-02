import { Column, Entity, Index, OneToMany } from 'typeorm';
import { EntityInit } from '../entity-init/entity.init';
import { TrackingEvent } from '../tracking-event/tracking.event.entity';

@Entity('event_status')
export class EventStatus extends EntityInit {
  @Index({ unique: true })
  @Column({ nullable: false, type: 'varchar' })
  value: string;

  @OneToMany(() => TrackingEvent, (event) => event.eventStatus)
  event: TrackingEvent[];
}
