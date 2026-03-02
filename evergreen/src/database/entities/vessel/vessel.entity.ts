import { Column, Entity, Index, OneToMany } from 'typeorm';
import { EntityInit } from '../entity-init/entity.init';
import { Booking } from '../booking/booking.entity';

@Entity('vessel')
export class Vessel extends EntityInit {
  @Index({ unique: true })
  @Column({ nullable: false, type: 'varchar' })
  value: string;

  @OneToMany(() => Booking, (booking) => booking.vessel)
  booking: Booking[];
}
