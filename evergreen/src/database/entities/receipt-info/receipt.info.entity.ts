import { Entity, Column, JoinColumn, ManyToOne, OneToOne } from 'typeorm';
import { EntityInit } from '../entity-init/entity.init';
import { Location } from '../location/location.entity';
import { Booking } from '../booking/booking.entity';

@Entity('receipt_info')
export class ReceiptInfo extends EntityInit {
  @Column({ nullable: true, type: 'varchar' })
  cutOffDate: string;

  @OneToOne(() => Booking, (booking) => booking.receiptInfo, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'booking_id' })
  booking: Booking;

  @ManyToOne(() => Location, (location) => location.receiptInfo)
  @JoinColumn({ name: 'location_id' })
  location: Location;
}
