import { Entity, Column, OneToOne, JoinColumn, OneToMany } from 'typeorm';
import { Task } from '../task/task.entity';
import { TrackingDataBasicInfo } from '../tracking-data-basic-info/tracking.data.basic.info.entity';
import { EntityInit } from '../entity-init/entity.init';
import { RoutingInfo } from '../routing-info/routing.info.entity';
import { Container } from '../container/container.entity';

@Entity('tracking_data')
export class TrackingData extends EntityInit {
  @Column({ nullable: false, name: 'return_track_no', type: 'varchar' })
  returnTrackNo: string;

  @OneToOne(() => Task, (task) => task.trackingData, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'task_id' })
  task: Task;

  @OneToOne(() => TrackingDataBasicInfo, (basicInfo) => basicInfo.trackingData)
  basicInfo: TrackingDataBasicInfo;

  @OneToMany(() => RoutingInfo, (routingInfo) => routingInfo.trackingData)
  routingInfo: RoutingInfo[];

  @OneToMany(() => Container, (container) => container.trackingData)
  container: Container[];
}
