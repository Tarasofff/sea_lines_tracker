import { Column, Entity, JoinColumn, ManyToOne } from 'typeorm';
import { EntityInit } from '../entity-init/entity.init';
import { EventStatus } from '../event-status/event.status.entity';
import { Location } from '../location/location.entity';
import { Yard } from '../yard/yard.entity';
import { Vessel } from '../vessel/vessel.entity';
import { CargoTrackingStatus } from '../cargo-tracking-status/cargo.tracking.status.entity';
import { CargoTracking } from '../cargo-tracking/cargo.tracking.entity';

@Entity('cargo_tracking_details')
export class CargoTrackingDetails extends EntityInit {
  @Column({ nullable: true, type: 'varchar' })
  date: string;

  @Column({ nullable: false, type: 'int' })
  step: number;

  @Column({ nullable: true, type: 'varchar' })
  voyage: string;

  @ManyToOne(() => EventStatus, (eventStatus) => eventStatus.cargoTrackingDetails)
  @JoinColumn({ name: 'event_status_id' })
  eventStatus: EventStatus;

  @ManyToOne(() => Location, (location) => location.cargoTrackingDetails)
  @JoinColumn({ name: 'location_id' })
  location: Location;

  @ManyToOne(() => Yard, (yard) => yard.cargoTrackingDetails)
  @JoinColumn({ name: 'yard_id' })
  yard: Yard;

  @ManyToOne(() => Vessel, (vessel) => vessel.cargoTrackingDetails)
  @JoinColumn({ name: 'vessel_id' })
  vessel: Vessel;

  @ManyToOne(() => CargoTrackingStatus, (cargoTrackingStatus) => cargoTrackingStatus.cargoTrackingDetails)
  @JoinColumn({ name: 'cargo_tracking_status_id' })
  cargoTrackingStatus: CargoTrackingStatus;

  @ManyToOne(() => CargoTracking, (vessel) => vessel.cargoTrackingDetails, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'cargo_tracking_id' })
  cargoTracking: CargoTracking;
}
