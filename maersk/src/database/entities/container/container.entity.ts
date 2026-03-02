import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  JoinColumn,
  OneToMany,
  ManyToOne,
} from 'typeorm';
import { Task } from '../task/task.entity';
import { Location } from '../location/location.entity';

@Entity('container')
export class Container {
  @PrimaryGeneratedColumn()
  id: number;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;

  @Column({ nullable: true })
  number: string;

  @Column({ nullable: true })
  type: string;

  @Column({ nullable: true })
  from: string;

  @Column({ nullable: true })
  to: string;

  @Column({ nullable: true, name: 'last_location' })
  lastLocation: string;

  @Column({ nullable: true, name: 'last_status' })
  lastStatus: string;

  @Column({ nullable: true, name: 'estimated_arrival_date' })
  estimatedArrivalDate: string;

  @OneToMany(() => Location, (locations) => locations.container, { cascade: ['insert'] })
  locations: Location[];

  @ManyToOne(() => Task, (task) => task.containers, { onDelete: 'CASCADE' })
  @JoinColumn()
  task: Task;
}
