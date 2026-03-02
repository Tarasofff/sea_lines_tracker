import { Column, Entity, OneToMany } from 'typeorm';
import { EntityInit } from '../entity-init/entity.init';
import { CargoTrackingDetails } from '../cargo-tracking-details/cargo.tracking.details.entity';

@Entity('cargo_tracking_status')
export class CargoTrackingStatus extends EntityInit {
  @Column({ nullable: false, type: 'varchar' })
  value: string;

  @OneToMany(() => CargoTrackingDetails, (cargoTrackingDetails) => cargoTrackingDetails.cargoTrackingStatus)
  cargoTrackingDetails: CargoTrackingDetails[];
}
