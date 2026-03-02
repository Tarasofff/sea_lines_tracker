import { Entity, Column, OneToMany, JoinColumn, OneToOne } from 'typeorm';
import { Container } from '../container/container.entity';
import { Task } from '../task/task.entity';
import { EntityInit } from '../entity-init/entity.init';

@Entity('booking')
export class Booking extends EntityInit {
  @Column({ nullable: false, type: 'varchar', name: 'booking_number' })
  bookingNumber: string;

  @OneToMany(() => Container, (containers) => containers.booking, { cascade: true })
  containers: Container[];

  @OneToOne(() => Task, (task) => task.booking, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'task_id' })
  task: Task;
}
