import { Entity, Column, Index, OneToMany } from 'typeorm';
import { EntityInit } from '../entity-init/entity.init';
import { Booking } from '../booking/booking.entity';

@Entity('booking_status')
export class BookingStatus extends EntityInit {
  @Index({ unique: true })
  @Column({ nullable: false, type: 'varchar' })
  value: string;

  @OneToMany(() => Booking, (booking) => booking.status)
  booking: Booking[];
}
