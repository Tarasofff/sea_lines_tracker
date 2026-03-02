import { Entity, Column, ManyToOne, OneToMany, JoinColumn, OneToOne } from 'typeorm';
import { Booking } from '../booking/booking.entity';
import { Container } from '../container/container.entity';
import { Task } from '../task/task.entity';
import { EntityInit } from '../entity-init/entity.init';

@Entity('bill_of_lading')
export class BillOfLading extends EntityInit {
  @Column({ nullable: true, name: 'bill_of_lading_number', type: 'varchar' })
  billOfLadingNumber: string;

  @Column({ nullable: true, name: 'shipped_from', type: 'varchar' })
  shippedFrom: string;

  @Column({ nullable: true, name: 'shipped_to', type: 'varchar' })
  shippedTo: string;

  @Column({ nullable: true, name: 'port_of_load', type: 'varchar' })
  portOfLoad: string;

  @Column({ nullable: true, name: 'port_of_discharge', type: 'varchar' })
  portOfDischarge: string;

  @Column({ nullable: true, name: 'final_port_of_delivery_eta_date', type: 'varchar' })
  finalPortOfDeliveryEtaDate: string;

  @ManyToOne(() => Booking, (booking) => booking.billOfLadings, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'booking_id' })
  booking: Booking;

  @OneToMany(() => Container, (containers) => containers.billOfLading, { cascade: true })
  containers: Container[];

  @OneToOne(() => Task, (task) => task.billOfLading, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'task_id' })
  task: Task;
}
