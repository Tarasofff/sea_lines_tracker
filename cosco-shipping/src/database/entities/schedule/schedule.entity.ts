import { Entity, Column, JoinColumn, ManyToOne } from 'typeorm';
import { Booking } from '../booking/booking.entity';
import { EntityInit } from '../entity-init/entity.init';

@Entity('schedule')
export class Schedule extends EntityInit {
  @Column({ nullable: true, type: 'varchar', name: 'actual_shipping_date' })
  actualShippingDate: string;

  @Column({ nullable: true, type: 'varchar', name: 'actual_discharge_date' })
  actualDischargeDate: string;

  @Column({ nullable: true, type: 'varchar', name: 'actual_departure_date' })
  actualDepartureDate: string;

  @Column({ nullable: true, type: 'varchar', name: 'actual_arrival_date' })
  actualArrivalDate: string;

  @Column({ nullable: true, type: 'varchar', name: 'estimated_arrival_date' })
  estimatedArrivalDate: string;

  @Column({ nullable: true, type: 'varchar', name: 'expected_date_of_departure' })
  expectedDateOfDeparture: string;

  @Column({ nullable: true, type: 'varchar', name: 'port_of_discharge' })
  portOfDischarge: string;

  @Column({ nullable: true, type: 'varchar', name: 'port_of_loading' })
  portOfLoading: string;

  @Column({ nullable: false, type: 'varchar' })
  vessel: string;

  @Column({ nullable: true, type: 'varchar' })
  location: string;

  @Column({ nullable: true, type: 'varchar' })
  service: string;

  @Column({ nullable: true, type: 'varchar', name: 'trans_type' })
  transType: string;

  @Column({ nullable: true, type: 'varchar' })
  voyage: string;

  @ManyToOne(() => Booking, (booking) => booking.schedules, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'booking_id' })
  booking: Booking;
}
