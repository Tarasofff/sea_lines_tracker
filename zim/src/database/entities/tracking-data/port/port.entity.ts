import { Entity, Column, Index, OneToMany, JoinColumn, ManyToOne } from 'typeorm';
import { EntityInit } from '../../entity-init/entity.init';
import { Country } from '../country/country.entity';
import { RoutingDetails } from '../routing-details/routing.details.entity';
import { BlRouteDeliveryInfo } from '../bl-route-delivery-info/bl.route.delivery.info.entity';

@Entity('port')
@Index(['name', 'country.id'], { unique: true })
export class Port extends EntityInit {
  @Column({ nullable: false, type: 'varchar' })
  name: string;

  @ManyToOne(() => Country, (country) => country.port)
  @JoinColumn({ name: 'country_id' })
  country: Country;

  @OneToMany(() => RoutingDetails, (routingDetails) => routingDetails.port)
  routingDetails: RoutingDetails[];

  @OneToMany(() => BlRouteDeliveryInfo, (blRouteDeliveryInfo) => blRouteDeliveryInfo.port)
  blRouteDeliveryInfo: BlRouteDeliveryInfo[];
}
