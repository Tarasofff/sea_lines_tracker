import { Entity, Column, Index, OneToMany } from 'typeorm';
import { EntityInit } from '../../entity-init/entity.init';
import { BlRouteDeliveryInfo } from '../bl-route-delivery-info/bl.route.delivery.info.entity';

@Entity('port_type')
export class PortType extends EntityInit {
  @Index({ unique: true })
  @Column({ nullable: false, type: 'varchar' })
  value: string;

  @OneToMany(() => BlRouteDeliveryInfo, (blRouteDeliveryInfo) => blRouteDeliveryInfo.portType)
  blRouteDeliveryInfo: BlRouteDeliveryInfo[];
}
