import { Entity, Column, Index, OneToMany } from 'typeorm';
import { EntityInit } from '../entity-init/entity.init';
import { ReceiptInfo } from '../receipt-info/receipt.info.entity';
import { LoadingInfo } from '../loading-info/loading.info.entity';
import { DischargeInfo } from '../discharge-info/discharge.info.entity';
import { DeliveryInfo } from '../delivery-info/delivery.info.entity';

@Entity('location')
export class Location extends EntityInit {
  @Index({ unique: true })
  @Column({ nullable: false, type: 'varchar' })
  name: string;

  @OneToMany(() => ReceiptInfo, (receiptInfo) => receiptInfo.location)
  receiptInfo: ReceiptInfo[];

  @OneToMany(() => LoadingInfo, (loadingInfo) => loadingInfo.location)
  loadingInfo: LoadingInfo[];

  @OneToMany(() => DischargeInfo, (dischargeInfo) => dischargeInfo.location)
  dischargeInfo: DischargeInfo[];

  @OneToMany(() => DeliveryInfo, (deliveryInfo) => deliveryInfo.location)
  deliveryInfo: DeliveryInfo[];
}
