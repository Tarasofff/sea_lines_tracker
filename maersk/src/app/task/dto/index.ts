import { Expose, Exclude, Transform, plainToInstance } from 'class-transformer';
import { parseISO, isAfter } from 'date-fns';
import { Container, Task } from 'src/database/entities';
import { seaLine } from 'src/core/constants';
import helpers from 'src/core/helpers';
import { TaskTypes } from 'src/libs/types';

enum VesselStatus {
  ARRIVAL = 'vessel arrival',
  DEPARTURE = 'vessel departure',
}

class TrackingData {
  @Exclude()
  id: number;

  @Exclude()
  createdAt: Date;

  @Exclude()
  updatedAt: Date;

  @Exclude()
  number: string;

  @Exclude()
  trackingNumber: string;

  @Exclude()
  type: TaskTypes;

  @Exclude()
  referenceId: string;

  @Exclude()
  company: string;

  @Exclude()
  updated: string;

  @Exclude()
  containers: Container[];

  @Expose()
  @Transform(({ obj }: { obj: Task }) => {
    if (obj.containers?.length === 1 && obj.containers.at(0).number) {
      return obj.containers.at(0).number;
    }
  })
  container_number: string;

  @Expose()
  @Transform(({ obj }: { obj: Task }) => {
    const container = obj.containers.at(0);

    const findPlaceOfLoading = container.locations.find(
      (location) =>
        location.events.find((event) => event.status.toLowerCase() === VesselStatus.DEPARTURE && event.date) &&
        location.location.toLowerCase() === container.from.toLowerCase(),
    );

    const findFirstVesselDepartureMatch = container.locations.find((location) =>
      location.events.find((event) => event.status.toLowerCase() === VesselStatus.DEPARTURE && event.date),
    );

    const vesselLocation = findPlaceOfLoading || findFirstVesselDepartureMatch;
    if (vesselLocation) {
      const date = vesselLocation.events.find((event) => event.status.toLowerCase() === VesselStatus.DEPARTURE).date;

      const dateFormat = helpers.dateFormat(date);
      const currentDate = helpers.dateFormat(new Date());
      const dateFormatIso = parseISO(dateFormat);
      const currentDateIso = parseISO(currentDate);
      if (isAfter(dateFormatIso, currentDateIso)) {
        return dateFormat;
      }
    }
  })
  planned_departure_date: Date;

  @Expose()
  @Transform(({ obj }: { obj: Task }) => {
    const container = obj.containers.at(0);

    const findPlaceOfLoading = container.locations.find(
      (location) =>
        location.events.find((event) => event.status.toLowerCase() === VesselStatus.DEPARTURE && event.date) &&
        location.location.toLowerCase() === container.from.toLowerCase(),
    );

    const findFirstVesselDepartureMatch = container.locations.find((location) =>
      location.events.find((event) => event.status.toLowerCase() === VesselStatus.DEPARTURE && event.date),
    );

    const vesselLocation = findPlaceOfLoading || findFirstVesselDepartureMatch;

    if (vesselLocation) {
      const date = vesselLocation.events.find((event) => event.status.toLowerCase() === VesselStatus.DEPARTURE).date;

      const dateFormat = helpers.dateFormat(date);
      const currentDate = helpers.dateFormat(new Date());
      const dateFormatIso = parseISO(dateFormat);
      const currentDateIso = parseISO(currentDate);
      if (isAfter(currentDateIso, dateFormatIso)) {
        return dateFormat;
      }
    }
  })
  departure_date: Date;

  @Expose()
  @Transform(({ obj }: { obj: Task }) => {
    const container = obj.containers.at(0);

    const findPlaceOfDelivery = container.locations.find(
      (location) =>
        location.events.find((event) => event.status.toLowerCase() === VesselStatus.ARRIVAL && event.date) &&
        location.location.toLowerCase() === container.to.toLowerCase(),
    );

    const findFirstVesselArrivalMatch = [...container.locations.reverse()].find((location) =>
      location.events.find((event) => event.status.toLowerCase() === VesselStatus.ARRIVAL && event.date),
    );

    const vesselLocation = findPlaceOfDelivery || findFirstVesselArrivalMatch;

    if (vesselLocation) {
      const date = vesselLocation.events.find((event) => event.status.toLowerCase() === VesselStatus.ARRIVAL).date;

      const dateFormat = helpers.dateFormat(date);
      const currentDate = helpers.dateFormat(new Date());
      const dateFormatIso = parseISO(dateFormat);
      const currentDateIso = parseISO(currentDate);
      if (isAfter(currentDateIso, dateFormatIso)) {
        return dateFormat;
      }
    }
  })
  arrival_date: Date;

  @Expose()
  @Transform(({ obj }: { obj: Task }) => {
    const container = obj.containers.at(0);

    const findPlaceOfDelivery = container.locations.find(
      (location) =>
        location.events.find((event) => event.status.toLowerCase() === VesselStatus.ARRIVAL && event.date) &&
        location.location.toLowerCase() === container.to.toLowerCase(),
    );

    const findFirstVesselArrivalMatch = [...container.locations.reverse()].find((location) =>
      location.events.find((event) => event.status.toLowerCase() === VesselStatus.ARRIVAL && event.date),
    );

    const vesselLocation = findPlaceOfDelivery || findFirstVesselArrivalMatch;

    if (vesselLocation) {
      const date = vesselLocation.events.find((event) => event.status.toLowerCase() === VesselStatus.ARRIVAL).date;

      const dateFormat = helpers.dateFormat(date);
      const currentDate = helpers.dateFormat(new Date());
      const dateFormatIso = parseISO(dateFormat);
      const currentDateIso = parseISO(currentDate);
      if (isAfter(dateFormatIso, currentDateIso)) {
        return dateFormat;
      }
    } else if (container.estimatedArrivalDate) {
      return helpers.dateFormat(container.estimatedArrivalDate);
    }
  })
  planned_arrival_date: Date;
}

export class TaskData {
  @Expose()
  id: number;

  @Expose({ groups: ['full_task_data'] })
  createdAt: Date;

  @Expose({ groups: ['full_task_data'] })
  updatedAt: Date;

  @Exclude()
  type: TaskTypes;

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
  containers: Container[];

  @Expose({ groups: ['full_task_data'] })
  @Transform(({ obj }: { obj: Task }) => {
    if (obj.containers?.length) {
      return plainToInstance(TrackingData, obj);
    }
  })
  trackingData: TrackingData;
}
