import { Entity, Column, ManyToOne, JoinColumn } from 'typeorm';
import { Event } from '../event/event.entity';
import { EntityInit } from '../entity-init/entity.init';

@Entity('intermediary_port_calls')
export class IntermediaryPortCalls extends EntityInit {
  @Column({ nullable: true, type: 'varchar', name: 'location_name' })
  locationName: string;

  @Column({ nullable: true, type: 'varchar' })
  country: string;

  @Column({ nullable: true, type: 'varchar', name: 'estimated_departure_time' })
  estimatedDepartureTime: string;

  @Column({ nullable: true, type: 'varchar', name: 'estimated_arrival_time' })
  estimatedArrivalTime: string;

  @ManyToOne(() => Event, (event) => event.intermediaryPortCalls, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'event_id' })
  event: Event;
}
