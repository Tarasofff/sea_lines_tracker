import { Entity, Column, ManyToOne, OneToMany, JoinColumn } from 'typeorm';
import { Container } from '../container/container.entity';
import { IntermediaryPortCalls } from '../intermediary-port-calls/intermediary.port.calls.entity';
import { EntityInit } from '../entity-init/entity.init';

@Entity('event')
export class Event extends EntityInit {
  @Column({ nullable: false, type: 'varchar' })
  date: string;

  @Column({ nullable: true, type: 'varchar' })
  location: string;

  @Column({ nullable: false, type: 'varchar' })
  description: string;

  @ManyToOne(() => Container, (container) => container.events, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'container_id' })
  container: Container;

  @OneToMany(() => IntermediaryPortCalls, (intermediaryPortCalls) => intermediaryPortCalls.event, {
    cascade: true,
  })
  intermediaryPortCalls: IntermediaryPortCalls[];
}
