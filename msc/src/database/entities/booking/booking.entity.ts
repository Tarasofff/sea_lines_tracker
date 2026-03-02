import { Entity, Column, OneToMany, JoinColumn, OneToOne } from 'typeorm';
import { BillOfLading } from '../bill-of-lading/bill.of.lading.entity';
import { Task } from '../task/task.entity';
import { EntityInit } from '../entity-init/entity.init';

@Entity('booking')
export class Booking extends EntityInit {
  @Column({ nullable: false, type: 'varchar', name: 'booking_number' })
  bookingNumber: string;

  @OneToMany(() => BillOfLading, (billOfLadings) => billOfLadings.booking, { cascade: true })
  billOfLadings: BillOfLading[];

  @OneToOne(() => Task, (task) => task.booking, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'task_id' })
  task: Task;
}
