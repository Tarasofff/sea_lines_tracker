import { Entity, Column, Index, OneToMany } from 'typeorm';
import { EntityInit } from '../../entity-init/entity.init';
import { BlRouteDeliveryInfo } from '../bl-route-delivery-info/bl.route.delivery.info.entity';
import { BlRoutingDeliveryTypeValues } from 'src/libs/types';

@Entity('bl_route_delivery_type')
export class BlRouteDeliveryType extends EntityInit {
  @Index({ unique: true })
  @Column({ nullable: false, type: 'varchar' })
  value: BlRoutingDeliveryTypeValues;

  @OneToMany(() => BlRouteDeliveryInfo, (blRouteDeliveryInfo) => blRouteDeliveryInfo.deliveryType)
  blRouteDeliveryInfo: BlRouteDeliveryInfo[];
}
