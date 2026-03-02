import { Entity, Column, JoinColumn, ManyToOne } from 'typeorm';
import { EntityInit } from '../entity-init/entity.init';
import { Booking } from '../booking/booking.entity';

@Entity('container')
export class Container extends EntityInit {
  @Column({ nullable: false, name: 'tracking_number', type: 'varchar' })
  trackingNumber: string;

  @Column({ nullable: true, type: 'varchar' })
  size: string;

  @Column({ nullable: true, type: 'varchar', name: 'estimated_date_of_arrival' })
  estimatedDateOfArrival: string;

  @Column({ nullable: true, type: 'varchar', name: 'gross_weight' })
  grossWeight: string;

  @Column({ nullable: true, type: 'varchar' })
  vgm: string;

  @Column({ nullable: true, type: 'varchar' })
  quantity: string;

  @Column({ nullable: true, type: 'varchar' })
  measurement: string;

  @Column({ nullable: true, type: 'varchar', name: 'pick_up_depot_date' })
  pickUpDepotDate: string;

  @Column({ nullable: true, type: 'varchar', name: 'full_id_depot_date' })
  fullInDepotDate: string;

  @ManyToOne(() => Booking, (booking) => booking.container, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'booking_id' })
  booking: Booking;
}
