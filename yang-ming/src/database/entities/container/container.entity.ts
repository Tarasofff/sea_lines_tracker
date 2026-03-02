import { Entity, Column, JoinColumn, ManyToOne } from 'typeorm';
import { EntityInit } from '../entity-init/entity.init';
import { TrackingData } from '../tracking-data/tracking.entity';

@Entity('container')
export class Container extends EntityInit {
  @Column({ type: 'varchar', nullable: false, name: 'tracking_number' })
  trackingNumber: string;

  @ManyToOne(() => TrackingData, (trackingData) => trackingData.container, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'tracking_data_id' })
  trackingData: TrackingData;
}
