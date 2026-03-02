import { Column, Entity, JoinColumn, ManyToOne } from 'typeorm';
import { EntityInit } from '../entity-init/entity.init';
import { CargoTracking } from '../cargo-tracking/cargo.tracking.entity';

@Entity('container')
export class Container extends EntityInit {
  @Column({ nullable: false, type: 'varchar', name: 'tracking_number' })
  trackingNumber: string;

  @Column({ nullable: true, type: 'varchar' })
  size: string;

  @Column({ nullable: true, type: 'varchar' })
  weight: string;

  @Column({ nullable: true, type: 'varchar', name: 'cop_no' })
  copNo: string;

  @Column({ nullable: true, type: 'varchar', name: 'seal_no' })
  sealNo: string;

  @ManyToOne(() => CargoTracking, (cargoTracking) => cargoTracking.container, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'cargo_tracking_id' })
  cargoTracking: CargoTracking;
}
