import { Entity, JoinColumn, OneToMany, ManyToOne, Column } from 'typeorm';
import { EntityInit } from '../../entity-init/entity.init';
import { CargoTracking } from '../cargo-tracking/cargo.tracking.entity';
import { Vessel } from '../vessel/vessel.entity';
import { BlRouteDeliveryInfo } from '../bl-route-delivery-info/bl.route.delivery.info.entity';

@Entity('bl_route_legs')
export class BlRouteLegs extends EntityInit {
  @Column({ nullable: true, name: 'actual_arrival_date_tz', type: 'varchar' })
  actualArrivalDateTZ: string;

  @Column({ nullable: true, name: 'arrival_date_tz', type: 'varchar' })
  arrivalDateTZ: string;

  @Column({ nullable: true, name: 'sailing_date_tz', type: 'varchar' })
  sailingDateTz: string;

  @Column({ nullable: true, type: 'varchar' })
  voyage: string;

  @ManyToOne(() => CargoTracking, (cargoTracking) => cargoTracking.blRouteLegs, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'cargo_tracking_id' })
  cargoTracking: CargoTracking;

  @ManyToOne(() => Vessel, (vessel) => vessel.blRoutingLegs)
  @JoinColumn({ name: 'vessel_id' })
  vessel: Vessel;

  @OneToMany(() => BlRouteDeliveryInfo, (deliveryInfo) => deliveryInfo.blRouteLegs, { cascade: true })
  deliveryInfo: BlRouteDeliveryInfo[];
}
