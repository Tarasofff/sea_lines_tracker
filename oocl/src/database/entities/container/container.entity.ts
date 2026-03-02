import { Entity, Column, JoinColumn, ManyToOne, OneToMany } from 'typeorm';
import { EntityInit } from '../entity-init/entity.init';
import { ContainerRouting } from '../container-routing/container.routing.entity';
import { Task } from '../task/task.entity';

@Entity('container')
export class Container extends EntityInit {
  @Column({ nullable: false, name: 'tracking_number', type: 'varchar' })
  trackingNumber: string;

  @Column({ nullable: false, name: 'full_tracking_number', type: 'varchar' })
  fullTrackingNumber: string;

  @ManyToOne(() => Task, (task) => task.container, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'task_id' })
  task: Task;

  @OneToMany(() => ContainerRouting, (routing) => routing.container, { cascade: true })
  routing: ContainerRouting[];
}
