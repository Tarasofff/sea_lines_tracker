import { Entity, Column, OneToOne, JoinColumn, ManyToOne } from 'typeorm';
import { Booking } from '../booking/booking.entity';
import { Container } from '../container/container.entity';
import { EntityInit } from '../entity-init/entity.init';
import { TaskType } from '../task-type/task.type.entity';

@Entity('task')
export class Task extends EntityInit {
  @Column({ nullable: false, type: 'varchar', name: 'tracking_number' })
  trackingNumber: string;

  @Column({ nullable: false, type: 'int', name: 'reference_id', comment: 'crm deal id' })
  referenceId: number;

  @Column({ nullable: false, default: false, type: 'boolean' })
  updated: boolean;

  @Column({ nullable: false, default: true, type: 'boolean', name: 'is_active' })
  isActive: boolean;

  @OneToOne(() => Booking, (booking) => booking.task, { cascade: true })
  booking: Booking;

  @OneToOne(() => Container, (container) => container.task, { cascade: true })
  container: Container;

  @ManyToOne(() => TaskType, (type) => type.task)
  @JoinColumn({ name: 'task_type_id' })
  type: TaskType;
}
