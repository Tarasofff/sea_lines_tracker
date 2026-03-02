import { Exclude, Expose, Transform, plainToInstance } from 'class-transformer';
import { TaskType, Task, Container, RoutingInfo, TrackingDataBasicInfo } from 'src/database/entities';
import { seaLine } from 'src/core/constants';
import { RoutingStages, RoutingStatuses } from '../constants';
import helpers from 'src/core/helpers';

class TrackingData {
  @Exclude()
  id: number;

  @Exclude()
  createdAt: Date;

  @Exclude()
  updatedAt: Date;

  @Exclude()
  returnTrackNo: string;

  @Exclude()
  task: Task;

  @Exclude()
  basicInfo: TrackingDataBasicInfo;

  @Exclude()
  routingInfo: RoutingInfo[];

  @Exclude()
  container: Container[];

  @Expose()
  @Transform(({ obj }: { obj: TrackingData }) => {
    if (obj?.container?.length === 1) {
      return obj.container.at(0).trackingNumber;
    }
  })
  container_number: string;

  @Expose()
  @Transform(({ obj }: { obj: TrackingData }) => {
    const routingInfo = obj.routingInfo.find(
      (routing) => routing.routingStage?.value === RoutingStages.VESSEL || !routing.routingStage,
    );

    if (routingInfo.routingStatus?.value === RoutingStatuses.ESTIMATED) {
      return helpers.dateFormat(routingInfo.date);
    }
  })
  planned_departure_date: Date;

  @Expose()
  @Transform(({ obj }: { obj: TrackingData }) => {
    const routingInfo = obj.routingInfo.find(
      (routing) => routing.routingStage?.value === RoutingStages.VESSEL || !routing.routingStage,
    );

    if (routingInfo.routingStatus?.value === RoutingStatuses.ACTUAL) {
      return helpers.dateFormat(routingInfo.date);
    }
  })
  departure_date: Date;

  @Expose()
  @Transform(({ obj }: { obj: TrackingData }) => {
    const routingInfo = [...obj.routingInfo.reverse()].find(
      (routing) => routing.routingStage?.value === RoutingStages.DESTINATION || !routing.routingStage,
    );

    if (routingInfo.routingStatus?.value === RoutingStatuses.ESTIMATED) {
      return helpers.dateFormat(routingInfo.date);
    }
  })
  planned_arrival_date: Date;

  @Expose()
  @Transform(({ obj }: { obj: TrackingData }) => {
    const routingInfo = [...obj.routingInfo.reverse()].find(
      (routing) => routing.routingStage?.value === RoutingStages.DESTINATION || !routing.routingStage,
    );

    if (routingInfo.routingStatus?.value === RoutingStatuses.ACTUAL) {
      return helpers.dateFormat(routingInfo.date);
    }
  })
  arrival_date: Date;
}

export class TaskData {
  @Expose()
  id: number;

  @Expose({ groups: ['full_task_data'] })
  createdAt: Date;

  @Expose({ groups: ['full_task_data'] })
  updatedAt: Date;

  @Exclude()
  type: TaskType;

  @Expose()
  trackingNumber: string;

  @Expose()
  referenceId: number;

  @Expose()
  @Transform(() => seaLine)
  seaLine: typeof seaLine;

  @Expose({ groups: ['full_task_data'] })
  updated: boolean;

  @Expose({ groups: ['full_task_data'] })
  @Transform(({ obj }: { obj: Task }) => {
    if (obj.trackingData) {
      return plainToInstance(TrackingData, obj.trackingData);
    }
  })
  trackingData: TrackingData;
}
