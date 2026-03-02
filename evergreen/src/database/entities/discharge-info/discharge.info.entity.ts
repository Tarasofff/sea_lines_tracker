import { Entity, Column, JoinColumn, ManyToOne, OneToOne } from 'typeorm';
import { EntityInit } from '../entity-init/entity.init';
import { Location } from '../location/location.entity';
import { Booking } from '../booking/booking.entity';

@Entity('discharge_info')
export class DischargeInfo extends EntityInit {
  @Column({ nullable: true, type: 'varchar' })
  eta: string;

  @OneToOne(() => Booking, (booking) => booking.dischargeInfo, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'booking_id' })
  booking: Booking;

  @ManyToOne(() => Location, (location) => location.dischargeInfo)
  @JoinColumn({ name: 'location_id' })
  location: Location;
}
