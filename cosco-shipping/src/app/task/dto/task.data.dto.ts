import { Expose, Exclude, Transform, plainToInstance } from 'class-transformer';
import { Booking, Container, Schedule, Task, TaskType } from 'src/database/entities';
import helpers from 'src/core/helpers';
import { isAfter, parseISO } from 'date-fns';
import { seaLine } from 'src/core/constants';

class BaseEntity {
  @Exclude()
  id: number;

  @Exclude()
  createdAt: Date;

  @Exclude()
  updatedAt: Date;
}

class BookingTrackingData extends BaseEntity {
  @Exclude()
  bookingNumber: string;

  @Exclude()
  vessel: string;

  @Exclude()
  voyage: string;

  @Exclude()
  portOfLoading: string;

  @Exclude()
  portOfDestination: string;

  @Exclude()
  expectedDate: Date;

  @Exclude()
  trackingGroupReferenceCode: string;

  @Exclude()
  containers: Container[];

  @Exclude()
  schedules: Schedule[];

  @Expose()
  @Transform(({ obj }: { obj: Booking }) => {
    if (!obj.containers.length || obj.containers.length > 1) {
      return undefined;
    }
    if (obj.containers.length === 1) {
      return obj.containers.at(0).containerNumber;
    }
  })
  container_number: string;

  @Expose()
  @Transform(({ obj }: { obj: Booking }) => {
    const date = obj.schedules.at(0)?.expectedDateOfDeparture;
    return date ? helpers.dateFormat(date) : undefined;
  })
  planned_departure_date: Date;

  @Expose()
  @Transform(({ obj }: { obj: Booking }) => {
    const date = obj.schedules.at(0)?.actualDepartureDate;
    return date ? helpers.dateFormat(date) : undefined;
  })
  departure_date: Date;

  @Expose()
  @Transform(({ obj }: { obj: Booking }) => {
    const date = obj.schedules.at(-1)?.estimatedArrivalDate;
    return date ? helpers.dateFormat(date) : undefined;
  })
  planned_arrival_date: Date;

  @Expose()
  @Transform(({ obj }: { obj: Booking }) => {
    const date = obj.schedules.at(-1)?.actualArrivalDate;
    return date ? helpers.dateFormat(date) : undefined;
  })
  arrival_date: Date;
}

class ContainerTrackingData extends BaseEntity {
  @Exclude()
  containerNumber: string;

  @Exclude()
  status: string;

  @Exclude()
  type: string;

  @Exclude()
  location: string;

  @Exclude()
  sealNumber: string;

  @Exclude()
  transportation: string;

  @Exclude()
  date: string;

  @Exclude()
  estimatedArrivalDate: string;

  @Expose()
  @Transform(({ obj }: { obj: Container }) => obj.containerNumber)
  container_number: string;

  @Expose()
  planned_departure_date: Date;

  @Expose()
  departure_date: Date;

  @Expose()
  @Transform(({ obj }: { obj: Container }) => {
    return obj?.estimatedArrivalDate.trim() ? helpers.dateFormat(obj.estimatedArrivalDate) : undefined;
  })
  planned_arrival_date: Date;

  @Expose()
  @Transform(({ obj }: { obj: Container }) => {
    const date = obj?.estimatedArrivalDate.trim();

    if (date) {
      const eta = helpers.dateFormat(date);
      const currentDate = helpers.dateFormat(new Date());
      const etdISO = parseISO(eta);
      const dateISO = parseISO(currentDate);
      if (isAfter(dateISO, etdISO)) {
        return eta;
      }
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

  @Exclude()
  booking: Booking;

  @Exclude()
  container: Container;

  @Expose({ groups: ['full_task_data'] })
  @Transform(({ obj }: { obj: Task }) => {
    if (obj?.booking) {
      return plainToInstance(BookingTrackingData, obj.booking);
    }

    if (obj?.container) {
      return plainToInstance(ContainerTrackingData, obj.container);
    }
  })
  trackingData: BookingTrackingData;
}
