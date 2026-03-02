import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Location } from '../location/location.entity';

@Entity('event')
export class Event {
  @PrimaryGeneratedColumn()
  id: number;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;

  @Column({ nullable: false })
  status: string;

  @Column({ nullable: true })
  date: string;

  @ManyToOne(() => Location, (location) => location.events, { onDelete: 'CASCADE' })
  @JoinColumn()
  location: Location;
}
