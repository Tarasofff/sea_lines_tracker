import { Entity, Column, Index, OneToMany } from 'typeorm';
import { EntityInit } from '../../entity-init/entity.init';
import { RoutingDetails } from '../routing-details/routing.details.entity';

@Entity('routing_status')
export class RoutingStatus extends EntityInit {
  @Index({ unique: true })
  @Column({ nullable: false, type: 'varchar' })
  value: string;

  @OneToMany(() => RoutingDetails, (routingDetails) => routingDetails.status)
  routingDetails: RoutingDetails[];
}
