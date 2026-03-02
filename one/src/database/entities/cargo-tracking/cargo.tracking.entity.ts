import { Column, Entity, JoinColumn, OneToMany, OneToOne } from 'typeorm';
import { EntityInit } from '../entity-init/entity.init';
import { Container } from '../container/container.entity';
import { CargoTrackingDetails } from '../cargo-tracking-details/cargo.tracking.details.entity';
import { Task } from '../task/task.entity';

@Entity('cargo_tracking')
export class CargoTracking extends EntityInit {
  @Column({ nullable: false, type: 'varchar', name: 'tracking_number' })
  trackingNumber: string;

  @Column({ nullable: true, type: 'varchar', name: 'bill_of_lading' })
  billOfLading: string;

  @OneToMany(() => Container, (container) => container.cargoTracking, { cascade: true })
  container: Container[];

  @OneToMany(() => CargoTrackingDetails, (cargoTrackingDetails) => cargoTrackingDetails.cargoTracking, {
    cascade: true,
  })
  cargoTrackingDetails: CargoTrackingDetails[];

  @OneToOne(() => Task, (task) => task.cargoTracking, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'task_id' })
  task: Task;
}
