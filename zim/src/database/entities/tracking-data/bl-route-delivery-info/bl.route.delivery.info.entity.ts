import { Entity, JoinColumn, ManyToOne, Column } from 'typeorm';
import { EntityInit } from '../../entity-init/entity.init';
import { BlRouteLegs } from '../bl-route-legs/bl.route.legs.entity';
import { Port } from '../port/port.entity';
import { PortType } from '../port-type/port.type.entity';
import { BlRouteDeliveryType } from '../bl-route-delivery-type/bl.delivery.route.type.entity';

@Entity('bl_route_delivery_info')
export class BlRouteDeliveryInfo extends EntityInit {
  @ManyToOne(() => BlRouteLegs, (blRouteLegs) => blRouteLegs.deliveryInfo, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'bl_route_legs_id' })
  blRouteLegs: BlRouteLegs;

  @ManyToOne(() => Port, (place) => place.blRouteDeliveryInfo)
  @JoinColumn({ name: 'port_id' })
  port: Port;

  @ManyToOne(() => PortType, (portType) => portType.blRouteDeliveryInfo)
  @JoinColumn({ name: 'port_type_id' })
  portType: PortType;

  @ManyToOne(() => BlRouteDeliveryType, (deliveryType) => deliveryType.blRouteDeliveryInfo)
  @JoinColumn({ name: 'bl_route_delivery_type_id' })
  deliveryType: BlRouteDeliveryType;
}
