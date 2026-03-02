import { Entity, Column, Index, OneToMany } from 'typeorm';
import { EntityInit } from '../entity-init/entity.init';
import { RoutingInfo } from '../routing-info/routing.info.entity';

@Entity('routing_status')
export class RoutingStatus extends EntityInit {
  @Index({ unique: true })
  @Column({ nullable: false, type: 'varchar' })
  value: string;

  @OneToMany(() => RoutingInfo, (routingInfo) => routingInfo.routingStatus)
  routingInfo: RoutingInfo[];
}
