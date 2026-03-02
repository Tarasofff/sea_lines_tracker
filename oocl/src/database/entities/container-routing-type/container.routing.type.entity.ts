import { Entity, Column, Index, OneToMany } from 'typeorm';
import { EntityInit } from '../entity-init/entity.init';
import { ContainerRouting } from '../container-routing/container.routing.entity';
import { RoutingTypeValues } from 'src/libs/types';

@Entity('container_routing_type')
export class ContainerRoutingType extends EntityInit {
  @Index({ unique: true })
  @Column({ nullable: false, type: 'varchar' })
  value: RoutingTypeValues;

  @OneToMany(() => ContainerRouting, (routing) => routing.type)
  routing: ContainerRouting[];
}
