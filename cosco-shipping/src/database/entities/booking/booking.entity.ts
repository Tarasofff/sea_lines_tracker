import { Entity, Column, OneToMany, JoinColumn, OneToOne } from 'typeorm';
import { Container } from '../container/container.entity';
import { Schedule } from '../schedule/schedule.entity';
import { Task } from '../task/task.entity';
import { EntityInit } from '../entity-init/entity.init';

@Entity('booking')
export class Booking extends EntityInit {
  @Column({ nullable: false, type: 'varchar', name: 'booking_number' })
  bookingNumber: string;

  @Column({ nullable: true, type: 'varchar' })
  vessel: string;

  @Column({ nullable: true, type: 'varchar' })
  voyage: string;

  @Column({ nullable: true, type: 'varchar', name: 'port_of_loading' })
  portOfLoading: string;

  @Column({ nullable: true, type: 'varchar', name: 'port_of_destination' })
  portOfDestination: string;

  @Column({ nullable: true, type: 'varchar', name: 'expected_date' })
  expectedDate: string;

  @Column({ nullable: true, type: 'varchar', name: 'tracking_group_reference_code' })
  trackingGroupReferenceCode: string;

  @OneToMany(() => Container, (containers) => containers.booking, { cascade: true })
  containers: Container[];

  @OneToMany(() => Schedule, (schedule) => schedule.booking, { cascade: true })
  schedules: Schedule[];

  @OneToOne(() => Task, (task) => task.booking, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'task_id' })
  task: Task;
}
