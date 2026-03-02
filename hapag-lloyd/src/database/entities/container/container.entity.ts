import { Entity, Column, OneToMany, ManyToOne, JoinColumn, OneToOne } from 'typeorm';
import { Booking } from '../booking/booking.entity';
import { Schedule } from '../schedule/schedule.entity';
import { Task } from '../task/task.entity';
import { EntityInit } from '../entity-init/entity.init';

@Entity('container')
export class Container extends EntityInit {
  @Column({ nullable: false, type: 'varchar', name: 'container_number' })
  containerNumber: string;

  @Column({ nullable: true, type: 'varchar' })
  type: string;

  @Column({ nullable: true, type: 'varchar' })
  date: string;

  @Column({ nullable: true, type: 'varchar', name: 'place_of_activity' })
  placeOfActivity: string;

  @Column({ nullable: true, type: 'varchar' })
  status: string;

  @Column({ nullable: true, type: 'varchar', name: 'document_no' })
  documentNo: string;

  @ManyToOne(() => Booking, (booking) => booking.containers, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'booking_id' })
  booking: Booking;

  @OneToMany(() => Schedule, (schedule) => schedule.container, { cascade: true })
  schedule: Schedule[];

  @OneToOne(() => Task, (task) => task.container, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'task_id' })
  task: Task;
}
