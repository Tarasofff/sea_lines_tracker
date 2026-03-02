import { Exclude, Expose, Transform, plainToInstance } from 'class-transformer';
import { isAfter, isBefore, parseISO } from 'date-fns';
import { CargoTracking, Task, TaskType } from 'src/database/entities';
import helpers from 'src/core/helpers';
import { BaseEntityExcludeFieldsDto } from './base.exclude.dto';
import { BlRouteLegs } from 'src/database/entities/tracking-data/bl-route-legs/bl.route.legs.entity';
import { seaLine } from 'src/core/constants';

enum RoutingStatus {
  DEPARTURE = 'vessel departure from port of loading',
  ARRIVAL = 'vessel arrival to port of discharge',
}

class ContainerDto extends BaseEntityExcludeFieldsDto {
  @Exclude()
  finalETADate: string;

  @Exclude()
  agreedETADate: string;

  @Exclude()
  container: ContainerDto[];

  @Exclude()
  blRouteLegs: BlRouteLegs[];

  @Expose()
  @Transform(({ obj }: { obj: CargoTracking }) => {
    if (obj.container?.length === 1) {
      return obj.container.at(0).trackingNumber;
    }
  })
  container_number: string;

  @Expose()
  @Transform(({ obj }: { obj: CargoTracking }) => {
    const routingDetails = obj.container
      .at(0)
      .routingDetails.find((routing) => routing.status.value.toLowerCase().includes(RoutingStatus.DEPARTURE));

    if (routingDetails?.date) {
      const formatDate = helpers.dateFormat(routingDetails.date);
      const currentDate = helpers.dateFormat(new Date());
      const formatDateIso = parseISO(formatDate);
      const currentDateIso = parseISO(currentDate);
      if (isBefore(currentDateIso, formatDateIso)) {
        return formatDate;
      }
    }
  })
  planned_departure_date: Date;

  @Expose()
  @Transform(({ obj }: { obj: CargoTracking }) => {
    const routingDetails = obj.container
      .at(0)
      .routingDetails.find((routing) => routing.status.value.toLowerCase().includes(RoutingStatus.DEPARTURE));

    if (routingDetails?.date) {
      const formatDate = helpers.dateFormat(routingDetails.date);
      const currentDate = helpers.dateFormat(new Date());
      const formatDateIso = parseISO(formatDate);
      const currentDateIso = parseISO(currentDate);
      if (isAfter(currentDateIso, formatDateIso)) {
        return formatDate;
      }
    }
  })
  departure_date: Date;

  @Expose()
  @Transform(({ obj }: { obj: CargoTracking }) => {
    const routingDetails = obj.container
      .at(0)
      .routingDetails.find((routing) => routing.status.value.toLowerCase().includes(RoutingStatus.ARRIVAL));

    if (routingDetails?.date) {
      const formatDate = helpers.dateFormat(routingDetails.date);
      const currentDate = helpers.dateFormat(new Date());
      const formatDateIso = parseISO(formatDate);
      const currentDateIso = parseISO(currentDate);
      if (isBefore(currentDateIso, formatDateIso)) {
        return formatDate;
      }
    }
  })
  planned_arrival_date: Date;

  @Expose()
  @Transform(({ obj }: { obj: CargoTracking }) => {
    const routingDetails = obj.container
      .at(0)
      .routingDetails.find((routing) => routing.status.value.toLowerCase().includes(RoutingStatus.ARRIVAL));

    if (routingDetails?.date) {
      const formatDate = helpers.dateFormat(routingDetails.date);
      const currentDate = helpers.dateFormat(new Date());
      const formatDateIso = parseISO(formatDate);
      const currentDateIso = parseISO(currentDate);
      if (isAfter(currentDateIso, formatDateIso)) {
        return formatDate;
      }
    }
  })
  arrival_date: Date;
}

export class TaskDataDto {
  @Expose()
  id: number;

  @Expose({ groups: ['full_task_data'] })
  createdAt: Date;

  @Expose({ groups: ['full_task_data'] })
  updatedAt: Date;

  @Expose()
  trackingNumber: string;

  @Expose()
  referenceId: number;

  @Expose()
  @Transform(() => seaLine)
  seaLine: typeof seaLine;

  @Expose({ groups: ['full_task_data'] })
  updated: boolean;

  @Exclude()
  cargoTracking: CargoTracking;

  @Exclude()
  type: TaskType;

  @Expose({ groups: ['full_task_data'] })
  @Transform(({ obj }: { obj: Task }) => {
    if (obj.cargoTracking?.container?.length) {
      return plainToInstance(ContainerDto, obj.cargoTracking);
    }
  })
  trackingData: ContainerDto;
}
