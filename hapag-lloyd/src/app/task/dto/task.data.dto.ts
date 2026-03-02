import { Expose, Exclude, Transform, plainToInstance } from 'class-transformer';
import { Booking, Container, Task } from 'src/database/entities';
import { seaLine } from 'src/core/constants';
import helpers from 'src/core/helpers';
import { scheduleStatus, transportMode } from '../constants';

class ContainerDto {
  @Exclude()
  id: number;

  @Exclude()
  createdAt: Date;

  @Exclude()
  updatedAt: Date;

  @Exclude()
  containerNumber: string;

  @Exclude()
  type: string;

  @Exclude()
  date: Date;

  @Exclude()
  placeOfActivity: string;

  @Exclude()
  status: string;

  @Exclude()
  documentNo: string;

  @Exclude()
  schedule: string;

  @Expose()
  @Transform(({ obj }: { obj: Container }) => obj.containerNumber)
  container_number: string;

  @Expose()
  @Transform(({ obj }: { obj: Container }) => {
    const vesselDepartureLocation = obj.schedule.find(
      (schedule) =>
        schedule.transport.toLowerCase() !== transportMode.TRUCK &&
        schedule.transport.toLowerCase() !== transportMode.RAIL,
    )?.placeOfActivity;

    const date = obj.schedule.find(
      (schedule) =>
        schedule.status.toLowerCase() === scheduleStatus.PLANNED_DEPARTURE &&
        schedule.placeOfActivity === vesselDepartureLocation,
    )?.date;
    return date ? helpers.dateFormat(date.split('T').at(0)) : undefined;
  })
  planned_departure_date: Date;

  @Expose()
  @Transform(({ obj }: { obj: Container }) => {
    const vesselDepartedLocation = obj.schedule.find(
      (schedule) =>
        schedule.transport.toLowerCase() !== transportMode.TRUCK &&
        schedule.transport.toLowerCase() !== transportMode.RAIL,
    )?.placeOfActivity;

    const date = obj.schedule.find(
      (schedule) =>
        schedule.status.toLowerCase() === scheduleStatus.DEPARTURE &&
        schedule.placeOfActivity === vesselDepartedLocation,
    )?.date;
    return date ? helpers.dateFormat(date.split('T').at(0)) : undefined;
  })
  departure_date: Date;

  @Expose()
  @Transform(({ obj }: { obj: Container }) => {
    const arrivalRoute = [...obj.schedule].reverse();
    const vesselArrivalLocation = arrivalRoute.find(
      (schedule) =>
        schedule.transport.toLowerCase() !== transportMode.TRUCK &&
        schedule.transport.toLowerCase() !== transportMode.RAIL,
    ).placeOfActivity;

    const date = arrivalRoute.find(
      (schedule) =>
        schedule.status.toLowerCase() === scheduleStatus.PLANNED_ARRIVAL &&
        schedule.placeOfActivity === vesselArrivalLocation,
    )?.date;
    return date ? helpers.dateFormat(date.split('T').at(0)) : undefined;
  })
  planned_arrival_date: Date;

  @Expose()
  @Transform(({ obj }: { obj: Container }) => {
    const arrivalRoute = [...obj.schedule].reverse();
    const vesselArrivedLocation = arrivalRoute.find(
      (schedule) =>
        schedule.transport.toLowerCase() !== transportMode.TRUCK &&
        schedule.transport.toLowerCase() !== transportMode.RAIL,
    )?.placeOfActivity;

    const date = arrivalRoute.find(
      (schedule) =>
        schedule.status.toLowerCase() === scheduleStatus.ARRIVAL && schedule.placeOfActivity === vesselArrivedLocation,
    )?.date;
    return date ? helpers.dateFormat(date.split('T').at(0)) : undefined;
  })
  arrival_date: Date;
}

class BookingDto {
  @Exclude()
  id: number;

  @Exclude()
  createdAt: Date;

  @Exclude()
  updatedAt: Date;

  @Exclude()
  bookingNumber: string;

  @Exclude()
  containers: Container[];

  @Expose()
  @Transform(({ obj }: { obj: Booking }) => {
    if (obj.containers.length === 1) {
      return obj.containers.at(0).containerNumber;
    }
  })
  container_number: string;

  @Expose()
  @Transform(({ obj }: { obj: Booking }) => {
    const container = obj.containers.at(0);
    if (container) {
      const vesselDepartureLocation = container.schedule.find(
        (schedule) =>
          schedule.transport.toLowerCase() !== transportMode.TRUCK &&
          schedule.transport.toLowerCase() !== transportMode.RAIL,
      )?.placeOfActivity;

      const date = container.schedule.find(
        (schedule) =>
          schedule.status.toLowerCase() === scheduleStatus.PLANNED_DEPARTURE &&
          schedule.placeOfActivity === vesselDepartureLocation,
      )?.date;
      return date ? helpers.dateFormat(date.split('T').at(0)) : undefined;
    }
  })
  planned_departure_date: Date;

  @Expose()
  @Transform(({ obj }: { obj: Booking }) => {
    const container = obj.containers.at(0);
    if (container) {
      const vesselDepartedLocation = container.schedule.find(
        (schedule) =>
          schedule.transport.toLowerCase() !== transportMode.TRUCK &&
          schedule.transport.toLowerCase() !== transportMode.RAIL,
      )?.placeOfActivity;

      const date = container.schedule.find(
        (schedule) =>
          schedule.status.toLowerCase() === scheduleStatus.DEPARTURE &&
          schedule.placeOfActivity === vesselDepartedLocation,
      )?.date;
      return date ? helpers.dateFormat(date.split('T').at(0)) : undefined;
    }
  })
  departure_date: Date;

  @Expose()
  @Transform(({ obj }: { obj: Booking }) => {
    const container = obj.containers.at(0);
    if (container) {
      const arrivalRoute = [...container.schedule].reverse();
      const vesselArrivalLocation = arrivalRoute.find(
        (schedule) =>
          schedule.transport.toLowerCase() !== transportMode.TRUCK &&
          schedule.transport.toLowerCase() !== transportMode.RAIL,
      )?.placeOfActivity;

      const date = arrivalRoute.find(
        (schedule) =>
          schedule.status.toLowerCase() === scheduleStatus.PLANNED_ARRIVAL &&
          schedule.placeOfActivity === vesselArrivalLocation,
      )?.date;
      return date ? helpers.dateFormat(date.split('T').at(0)) : undefined;
    }
  })
  planned_arrival_date: Date;

  @Expose()
  @Transform(({ obj }: { obj: Booking }) => {
    const container = obj.containers.at(0);
    if (container) {
      const arrivalRoute = [...container.schedule].reverse();
      const vesselArrivedLocation = arrivalRoute.find(
        (schedule) =>
          schedule.transport.toLowerCase() !== transportMode.TRUCK &&
          schedule.transport.toLowerCase() !== transportMode.RAIL,
      )?.placeOfActivity;

      const date = arrivalRoute.find(
        (schedule) =>
          schedule.status.toLowerCase() === scheduleStatus.ARRIVAL &&
          schedule.placeOfActivity === vesselArrivedLocation,
      )?.date;
      return date ? helpers.dateFormat(date.split('T').at(0)) : undefined;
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
  type: string;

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
  booking: Booking;

  @Exclude()
  container: Container;

  @Expose({ groups: ['full_task_data'] })
  @Transform(({ obj }: { obj: Task }) => {
    switch (true) {
      case !!obj?.booking: {
        return plainToInstance(BookingDto, obj.booking);
      }
      case !!obj?.container: {
        return plainToInstance(ContainerDto, obj.container);
      }
    }
  })
  trackingData: ContainerDto;
}
