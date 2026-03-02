import { CargoTracking } from './../cargo-tracking/cargo.tracking.entity';
import { Entity, Column, JoinColumn, ManyToOne, OneToMany } from 'typeorm';
import { EntityInit } from '../../entity-init/entity.init';
import { ContainerType } from '../container-type/container.type.entity';
import { RoutingDetails } from '../routing-details/routing.details.entity';

@Entity('container')
export class Container extends EntityInit {
  @Column({ nullable: false, name: 'tracking_number', type: 'varchar' })
  trackingNumber: string;

  @ManyToOne(() => ContainerType, (type) => type.container)
  @JoinColumn({ name: 'container_type_id' })
  type: ContainerType;

  @OneToMany(() => RoutingDetails, (routingDetails) => routingDetails.container, { cascade: true })
  routingDetails: RoutingDetails[];

  @ManyToOne(() => CargoTracking, (cargoTracking) => cargoTracking.container, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'cargo_tracking_id' })
  cargoTracking: CargoTracking;
}
