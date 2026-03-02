import { Entity, Column, OneToOne, JoinColumn, ManyToOne } from 'typeorm';
import { EntityInit } from '../../entity-init/entity.init';
import { CargoTracking } from '../../tracking-data';
import { TaskType } from '../task-type/task.type.entity';

@Entity('task')
export class Task extends EntityInit {
  @Column({ nullable: false, name: 'tracking_number', type: 'varchar' })
  trackingNumber: string;

  @Column({ nullable: false, name: 'reference_id', type: 'int', comment: 'crm deal id' })
  referenceId: number;

  @Column({ nullable: false, default: false, type: 'boolean' })
  updated: boolean;

  @Column({ nullable: false, default: true, type: 'boolean', name: 'is_active' })
  isActive: boolean;

  @OneToOne(() => CargoTracking, (cargoTracking) => cargoTracking.task, { cascade: true })
  cargoTracking: CargoTracking;

  @ManyToOne(() => TaskType, (type) => type.task)
  @JoinColumn({ name: 'task_type_id' })
  type: TaskType;
}
