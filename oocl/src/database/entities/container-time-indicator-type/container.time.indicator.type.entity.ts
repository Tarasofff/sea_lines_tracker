import { Entity, Column, Index, OneToMany } from 'typeorm';
import { EntityInit } from '../entity-init/entity.init';
import { ContainerRouting } from '../container-routing/container.routing.entity';

@Entity('container_time_indicator_type')
export class ContainerTimeIndicatorType extends EntityInit {
  @Index({ unique: true })
  @Column({ nullable: false, type: 'varchar' })
  value: string;

  @OneToMany(() => ContainerRouting, (routing) => routing.timeIndicatorType)
  routing: ContainerRouting[];
}
