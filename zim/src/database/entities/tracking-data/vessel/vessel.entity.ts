import { Entity, Column, Index, OneToMany } from 'typeorm';
import { EntityInit } from '../../entity-init/entity.init';
import { RoutingDetails } from '../routing-details/routing.details.entity';
import { BlRouteLegs } from '../bl-route-legs/bl.route.legs.entity';

@Entity('vessel')
export class Vessel extends EntityInit {
  @Index({ unique: true })
  @Column({ nullable: false, type: 'varchar' })
  name: string;

  @OneToMany(() => RoutingDetails, (routingDetails) => routingDetails.vessel)
  routingDetails: RoutingDetails[];

  @OneToMany(() => BlRouteLegs, (blRoutingLegs) => blRoutingLegs.vessel)
  blRoutingLegs: BlRouteLegs[];
}
