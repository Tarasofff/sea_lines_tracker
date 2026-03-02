import { Entity, Column, JoinColumn, ManyToOne, OneToOne } from 'typeorm';
import { Booking } from '../booking/booking.entity';
import { Task } from '../task/task.entity';
import { EntityInit } from '../entity-init/entity.init';

@Entity('container')
export class Container extends EntityInit {
  @Column({ nullable: false, type: 'varchar', name: 'container_number' })
  containerNumber: string;

  @Column({ nullable: true, type: 'varchar' })
  status: string;

  @Column({ nullable: true, type: 'varchar' })
  type: string;

  @Column({ nullable: true, type: 'varchar' })
  location: string;

  @Column({ nullable: true, type: 'varchar', name: 'seal_number' })
  sealNumber: string;

  @Column({ nullable: true, type: 'varchar' })
  transportation: string;

  @Column({ nullable: true, type: 'varchar' })
  date: string;

  @Column({ nullable: true, type: 'varchar', name: 'estimated_arrival_date' })
  estimatedArrivalDate: string;

  @ManyToOne(() => Booking, (booking) => booking.containers, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'booking_id' })
  booking: Booking;

  @OneToOne(() => Task, (task) => task.container, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'task_id' })
  task: Task;
}
