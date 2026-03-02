import { Column, Entity, JoinColumn, ManyToOne, OneToMany } from 'typeorm';
import { EntityInit } from '../entity-init/entity.init';
import { Task } from '../task/task.entity';
import { TrackingEvent } from '../tracking-event/tracking.event.entity';

@Entity('container')
export class Container extends EntityInit {
  @Column({ nullable: false, type: 'varchar', name: 'tracking_number' })
  trackingNumber: string;

  @ManyToOne(() => Task, (task) => task.container, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'task_id' })
  task: Task;

  @OneToMany(() => TrackingEvent, (event) => event.container, { cascade: true })
  event: TrackingEvent[];
}
