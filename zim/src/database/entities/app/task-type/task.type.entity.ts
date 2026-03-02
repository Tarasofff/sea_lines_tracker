import { Entity, Column, Index, OneToMany } from 'typeorm';
import { Task } from '../task/task.entity';
import { EntityInit } from '../../entity-init/entity.init';

@Entity('task_type')
export class TaskType extends EntityInit {
  @Index({ unique: true })
  @Column({ nullable: false, type: 'varchar' })
  value: string;

  @OneToMany(() => Task, (task) => task.type)
  task: Task[];
}
