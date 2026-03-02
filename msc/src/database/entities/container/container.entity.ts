import { Entity, Column, ManyToOne, OneToMany, JoinColumn } from 'typeorm';
import { BillOfLading } from '../bill-of-lading/bill.of.lading.entity';
import { Event } from '../event/event.entity';
import { EntityInit } from '../entity-init/entity.init';

@Entity('container')
export class Container extends EntityInit {
  @Column({ nullable: false, type: 'varchar', name: 'container_number' })
  containerNumber: string;

  @Column({ nullable: true, type: 'varchar', name: 'port_of_delivery_eta_date' })
  portOfDeliveryEtaDate: string;

  @Column({ nullable: true, type: 'varchar', name: 'container_type' })
  containerType: string;

  @Column({ nullable: true, type: 'varchar', name: 'latest_move' })
  latestMove: string;

  @ManyToOne(() => BillOfLading, (billOfLading) => billOfLading.containers, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'bill_of_lading_id' })
  billOfLading: BillOfLading;

  @OneToMany(() => Event, (events) => events.container, { cascade: ['insert'] })
  events: Event[];
}
