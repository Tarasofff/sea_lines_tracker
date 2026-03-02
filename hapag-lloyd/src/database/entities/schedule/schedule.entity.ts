import { Entity, Column, ManyToOne, JoinColumn } from 'typeorm';
import { Container } from '../container/container.entity';
import { EntityInit } from '../entity-init/entity.init';

@Entity('schedule')
export class Schedule extends EntityInit {
  @Column({ nullable: true, type: 'varchar' })
  date: string;

  @Column({ nullable: false, type: 'varchar' })
  status: string;

  @Column({ nullable: true, type: 'varchar', name: 'place_of_activity' })
  placeOfActivity: string;

  @Column({ nullable: true, type: 'varchar' })
  transport: string;

  @Column({ nullable: true, type: 'varchar' })
  voyage: string;

  @ManyToOne(() => Container, (container) => container.schedule, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'container_id' })
  container: Container;
}
