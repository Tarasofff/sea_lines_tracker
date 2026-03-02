import { Entity, Column, Index, OneToMany } from 'typeorm';
import { TaskTypeValues } from '@types';
import { EntityInit } from '../entity-init/entity.init';
import { Task } from '../task/task.entity';

@Entity('task_type')
export class TaskType extends EntityInit {
  @Index({ unique: true })
  @Column({ nullable: false, type: 'varchar' })
  value: TaskTypeValues;

  @OneToMany(() => Task, (task) => task.type)
  task: Task[];
}
