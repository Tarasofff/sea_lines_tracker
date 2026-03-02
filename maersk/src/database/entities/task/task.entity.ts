import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  OneToMany,
  JoinColumn,
  ManyToOne,
} from 'typeorm';
import { Container } from '../container/container.entity';
import { TaskType } from '../task-type/task.type.entity';

@Entity('task')
export class Task {
  @PrimaryGeneratedColumn()
  id: number;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;

  @Column({ nullable: false, name: 'tracking_number' })
  trackingNumber: string;

  @Column({ nullable: false, name: 'reference_id', comment: 'crm deal id' })
  referenceId: number;

  @Column({ nullable: false, default: true, type: 'boolean', name: 'is_active' })
  isActive: boolean;

  @Column({ nullable: false, default: false })
  updated: boolean;

  @ManyToOne(() => TaskType, (type) => type.task)
  @JoinColumn()
  type: TaskType;

  @OneToMany(() => Container, (container) => container.task, { cascade: true })
  containers: Container[];
}
