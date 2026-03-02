import { Exclude, Expose, Transform, plainToInstance } from 'class-transformer';
import { Container, Task, TaskType } from 'src/database/entities';
import { seaLine } from 'src/core/constants';
import helpers from 'src/core/helpers';
import { RoutingTypes } from 'src/libs/types';

enum TimeIndicatorTypes {
  ACTUAL = 'actual',
  ESTIMATED = 'estimated',
}
class TrackingData {
  @Exclude()
  id: number;

  @Exclude()
  createdAt: Date;

  @Exclude()
  updatedAt: Date;

  @Exclude()
  trackingNumber: string;

  @Exclude()
  type: TaskType;

  @Exclude()
  referenceId: number;

  @Exclude()
  updated: boolean;

  @Exclude()
  container: Container[];

  @Exclude()
  attempts: number;

  @Expose()
  @Transform(({ obj }: { obj: Task }) => {
    if (obj.container.length === 1) {
      return obj.container.at(0).trackingNumber;
    }
  })
  container_number: string;

  @Expose()
  @Transform(({ obj }: { obj: Task }) => {
    const routing = obj.container.at(0).routing;
    const departure = routing.find(
      (route) =>
        route.type?.value === RoutingTypes.POL &&
        route.timeIndicatorType?.value === TimeIndicatorTypes.ESTIMATED &&
        route?.date,
    );
    if (departure) {
      const date = departure.date?.split(',').at(0);
      return date ? helpers.dateFormat(date) : undefined;
    }
  })
  planned_departure_date: Date;

  @Expose()
  @Transform(({ obj }: { obj: Task }) => {
    const routing = obj.container.at(0).routing;
    const departure = routing.find(
      (route) =>
        route.type?.value === RoutingTypes.POL &&
        route.timeIndicatorType?.value === TimeIndicatorTypes.ACTUAL &&
        route?.date,
    );
    if (departure) {
      const date = departure.date?.split(',').at(0);
      return date ? helpers.dateFormat(date) : undefined;
    }
  })
  departure_date: Date;

  @Expose()
  @Transform(({ obj }: { obj: Task }) => {
    const routing = obj.container.at(0).routing;
    const arrival = routing.find(
      (route) =>
        route.type?.value === RoutingTypes.POD &&
        route.timeIndicatorType?.value === TimeIndicatorTypes.ESTIMATED &&
        route?.date,
    );
    if (arrival) {
      const date = arrival.date?.split(',').at(0);
      return date ? helpers.dateFormat(date) : undefined;
    }
  })
  planned_arrival_date: Date;

  @Expose()
  @Transform(({ obj }: { obj: Task }) => {
    const routing = obj.container.at(0).routing;
    const arrival = routing.find(
      (route) =>
        route.type?.value === RoutingTypes.POD &&
        route.timeIndicatorType?.value === TimeIndicatorTypes.ACTUAL &&
        route?.date,
    );
    if (arrival) {
      const date = arrival.date?.split(',').at(0);
      return date ? helpers.dateFormat(date) : undefined;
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

  @Expose()
  trackingNumber: string;

  @Exclude()
  type: string;

  @Expose()
  @Transform(() => seaLine)
  seaLine: typeof seaLine;

  @Exclude()
  container: Container[];

  @Expose()
  referenceId: number;

  @Expose({ groups: ['full_task_data'] })
  updated: boolean;

  @Expose({ groups: ['full_task_data'] })
  @Transform(({ obj }: { obj: Task }) => {
    if (obj.container?.length) {
      return plainToInstance(TrackingData, obj);
    }
  })
  trackingData: TrackingData;
}
