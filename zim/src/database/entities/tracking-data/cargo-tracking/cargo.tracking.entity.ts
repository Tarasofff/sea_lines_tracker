import { Entity, JoinColumn, OneToOne, OneToMany, Column } from 'typeorm';
import { EntityInit } from '../../entity-init/entity.init';
import { Task } from '../../app/task/task.entity';
import { Container } from '../container/container.entity';
import { BlRouteLegs } from '../bl-route-legs/bl.route.legs.entity';

@Entity('cargo_tracking')
export class CargoTracking extends EntityInit {
  @OneToOne(() => Task, (task) => task.cargoTracking, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'task_id' })
  task: Task;

  @Column({ nullable: true, type: 'varchar', name: 'final_eta_date' })
  finalETADate: string;

  @Column({ nullable: true, type: 'varchar', name: 'agreed_eta_date' })
  agreedETADate: string;

  @OneToMany(() => Container, (container) => container.cargoTracking, { cascade: true })
  container: Container[];

  @OneToMany(() => BlRouteLegs, (blRouteLegs) => blRouteLegs.cargoTracking, { cascade: true })
  blRouteLegs: BlRouteLegs[];
}
