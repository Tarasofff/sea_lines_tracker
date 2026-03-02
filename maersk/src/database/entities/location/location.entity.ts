import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  JoinColumn,
  OneToMany,
} from 'typeorm';
import { Container } from '../container/container.entity';
import { Event } from '../event/event.entity';

@Entity('location')
export class Location {
  @PrimaryGeneratedColumn()
  id: number;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;

  @Column({ nullable: false })
  location: string;

  @ManyToOne(() => Container, (container) => container.locations, { onDelete: 'CASCADE' })
  @JoinColumn()
  container: Container;

  @OneToMany(() => Event, (events) => events.location, { cascade: true })
  events: Event[];
}
