import { Column, Entity, Index, OneToMany } from 'typeorm';
import { EntityInit } from '../entity-init/entity.init';
import { CargoTrackingDetails } from '../cargo-tracking-details/cargo.tracking.details.entity';

@Entity('location')
export class Location extends EntityInit {
  @Index({ unique: true })
  @Column({ nullable: false, type: 'varchar' })
  value: string;

  @OneToMany(() => CargoTrackingDetails, (cargoTrackingDetails) => cargoTrackingDetails.location)
  cargoTrackingDetails: CargoTrackingDetails[];
}
