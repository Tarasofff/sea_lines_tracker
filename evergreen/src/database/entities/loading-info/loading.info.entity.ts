import { Entity, Column, JoinColumn, ManyToOne, OneToOne } from 'typeorm';
import { EntityInit } from '../entity-init/entity.init';
import { Location } from '../location/location.entity';
import { Booking } from '../booking/booking.entity';

@Entity('loading_info')
export class LoadingInfo extends EntityInit {
  @Column({ nullable: true, type: 'varchar' })
  cutOffDate: string;

  @Column({ nullable: true, type: 'varchar' })
  eta: string;

  @Column({ nullable: true, type: 'varchar' })
  etd: string;

  @Column({ nullable: true, type: 'varchar' })
  issueDate: string;

  @OneToOne(() => Booking, (booking) => booking.loadingInfo, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'booking_id' })
  booking: Booking;

  @ManyToOne(() => Location, (location) => location.loadingInfo)
  @JoinColumn({ name: 'location_id' })
  location: Location;
}
