import { Entity, Column, Index, OneToMany, CreateDateColumn, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';
import { TaskTypeValues } from 'src/libs/types';
import { Task } from '../task/task.entity';

@Entity('task_type')
export class TaskType {
  @PrimaryGeneratedColumn()
  id: number;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;

  @Index({ unique: true })
  @Column({ nullable: false, type: 'varchar' })
  value: TaskTypeValues;

  @OneToMany(() => Task, (task) => task.type)
  task: Task[];
}
