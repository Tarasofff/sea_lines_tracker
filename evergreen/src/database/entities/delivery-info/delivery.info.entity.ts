import { Entity, Column, JoinColumn, ManyToOne, OneToOne } from 'typeorm';
import { EntityInit } from '../entity-init/entity.init';
import { Location } from '../location/location.entity';
import { Booking } from '../booking/booking.entity';

@Entity('delivery_info')
export class DeliveryInfo extends EntityInit {
  @Column({ nullable: true, type: 'varchar' })
  eta: string;

  @Column({ nullable: true, type: 'varchar', name: 'amend_deadline' })
  amendDeadline: string;

  @OneToOne(() => Booking, (booking) => booking.deliveryInfo, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'booking_id' })
  booking: Booking;

  @ManyToOne(() => Location, (location) => location.deliveryInfo)
  @JoinColumn({ name: 'location_id' })
  location: Location;
}
