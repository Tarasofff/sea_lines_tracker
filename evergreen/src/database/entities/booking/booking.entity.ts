import { Entity, Column, JoinColumn, ManyToOne, OneToOne, OneToMany } from 'typeorm';
import { EntityInit } from '../entity-init/entity.init';
import { Task } from '../task/task.entity';
import { ReceiptInfo } from '../receipt-info/receipt.info.entity';
import { LoadingInfo } from '../loading-info/loading.info.entity';
import { DischargeInfo } from '../discharge-info/discharge.info.entity';
import { DeliveryInfo } from '../delivery-info/delivery.info.entity';
import { BookingStatus } from '../booking-status/booking.status.entity';
import { Vessel } from '../vessel/vessel.entity';
import { Container } from '../container/container.entity';

@Entity('booking')
export class Booking extends EntityInit {
  @Column({ nullable: true, name: 'tracking_number', type: 'varchar' })
  trackingNumber: string;

  @Column({ nullable: true, type: 'varchar' })
  voyage: string;

  @Column({ nullable: true, type: 'varchar', name: 'stowage_code' })
  stowageCode: string;

  @Column({ nullable: true, type: 'varchar', name: 'document_number' })
  documentNumber: string;

  @ManyToOne(() => Task, (task) => task.booking, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'task_id' })
  task: Task;

  @OneToOne(() => ReceiptInfo, (receiptInfo) => receiptInfo.booking, { cascade: true })
  receiptInfo: ReceiptInfo;

  @OneToOne(() => LoadingInfo, (loadingInfo) => loadingInfo.booking, { cascade: true })
  loadingInfo: LoadingInfo;

  @OneToOne(() => DischargeInfo, (dischargeInfo) => dischargeInfo.booking, { cascade: true })
  dischargeInfo: DischargeInfo;

  @OneToOne(() => DeliveryInfo, (deliveryInfo) => deliveryInfo.booking, { cascade: true })
  deliveryInfo: DeliveryInfo;

  @ManyToOne(() => BookingStatus, (status) => status.booking)
  @JoinColumn({ name: 'booking_status_id' })
  status: BookingStatus;

  @ManyToOne(() => Vessel, (vessel) => vessel.booking)
  @JoinColumn({ name: 'vessel_id' })
  vessel: Vessel;

  @OneToMany(() => Container, (container) => container.booking)
  container: Container[];
}
