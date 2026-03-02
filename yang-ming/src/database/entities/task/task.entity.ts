import { Entity, Column, JoinColumn, ManyToOne, OneToOne } from 'typeorm';
import { TaskType } from '../task-type/task.type.entity';
import { TrackingData } from '../tracking-data/tracking.entity';
import { EntityInit } from '../entity-init/entity.init';

@Entity('task')
export class Task extends EntityInit {
  @Column({ nullable: false, name: 'tracking_number', type: 'varchar' })
  trackingNumber: string;

  @Column({ nullable: false, name: 'reference_id', comment: 'deal id from crm', type: 'int' })
  referenceId: number;

  @Column({ nullable: false, default: false, type: 'boolean' })
  updated: boolean;

  @Column({ nullable: false, default: true, type: 'boolean', name: 'is_active' })
  isActive: boolean;

  @ManyToOne(() => TaskType, (type) => type.task)
  @JoinColumn({ name: 'task_type_id' })
  type: TaskType;

  @OneToOne(() => TrackingData, (trackingData) => trackingData.task, { cascade: true })
  trackingData: TrackingData;
}
