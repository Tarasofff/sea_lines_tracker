import { Entity, Column, Index, OneToMany } from 'typeorm';
import { TaskTypeValues } from 'src/libs/types';
import { Task } from '../task/task.entity';
import { EntityInit } from '../entity-init/entity.init';

@Entity('task_type')
export class TaskType extends EntityInit {
  @Index({ unique: true })
  @Column({ nullable: false, type: 'varchar' })
  value: TaskTypeValues;

  @OneToMany(() => Task, (task) => task.type)
  task: Task[];
}
