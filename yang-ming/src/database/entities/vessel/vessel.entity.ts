import { Entity, Column, Index, OneToMany } from 'typeorm';
import { EntityInit } from '../entity-init/entity.init';
import { TrackingDataBasicInfo } from '../tracking-data-basic-info/tracking.data.basic.info.entity';

@Entity('vessel')
export class Vessel extends EntityInit {
  @Index({ unique: true })
  @Column({ nullable: false, type: 'varchar' })
  value: string;

  @OneToMany(() => TrackingDataBasicInfo, (trackingDataBasicInfo) => trackingDataBasicInfo.vessel)
  trackingDataBasicInfo: TrackingDataBasicInfo[];
}
