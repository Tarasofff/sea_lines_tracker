import { Entity, ManyToOne, JoinColumn, Column } from 'typeorm';
import { EntityInit } from '../entity-init/entity.init';
import { TrackingData } from '../tracking-data/tracking.entity';
import { RoutingStage } from '../routing-stage/transport.type.entity';
import { RoutingStatus } from '../routing-status/routing.status.entity';

@Entity('routing_info')
export class RoutingInfo extends EntityInit {
  @Column({ type: 'int', nullable: false, default: 1 })
  seq: number;

  @Column({ type: 'varchar', nullable: true })
  date: string;

  @ManyToOne(() => TrackingData, (trackingData) => trackingData.routingInfo, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'tracking_data_id' })
  trackingData: TrackingData;

  @ManyToOne(() => RoutingStage, (routingStage) => routingStage.routingInfo)
  @JoinColumn({ name: 'routing_stage_id' })
  routingStage: RoutingStage;

  @ManyToOne(() => RoutingStatus, (routingStatus) => routingStatus.routingInfo)
  @JoinColumn({ name: 'routing_status_id' })
  routingStatus: RoutingStatus;
}
