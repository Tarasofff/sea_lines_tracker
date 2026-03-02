import { Exclude, Expose, Transform, plainToInstance } from 'class-transformer';
import { CargoTracking, CargoTrackingDetails, Container, EventStatuses } from 'src/database/entities';
import { cargoTrackingStatuses } from '../constants';
import { seaLine } from 'src/core/constants';
import helpers from 'src/core/helpers';

class TrackingData {
  @Exclude()
  id: number;

  @Exclude()
  createdAt: Date;

  @Exclude()
  updatedAt: Date;

  @Exclude()
  billOfLading: string;

  @Exclude()
  trackingNumber: string;

  @Exclude()
  container: Container[];

  @Exclude()
  cargoTrackingDetails: CargoTrackingDetails[];

  @Expose()
  @Transform(({ obj }) => (obj.container?.length === 1 ? obj.container.at(0).trackingNumber : undefined))
  container_number: string;

  @Expose()
  @Transform(({ obj }: { obj: CargoTracking }) => {
    if (obj.cargoTrackingDetails?.length) {
      const arrival = obj.cargoTrackingDetails.find(
        (tracking) =>
          (tracking?.cargoTrackingStatus?.value === cargoTrackingStatuses.DEPARTURE_V1 ||
            tracking?.cargoTrackingStatus?.value === cargoTrackingStatuses.DEPARTURE_V2) &&
          tracking?.eventStatus?.value === EventStatuses.E,
      );
      return arrival?.date ? helpers.dateFormat(arrival.date) : undefined;
    }
  })
  planned_departure_date: Date;

  @Expose()
  @Transform(({ obj }: { obj: CargoTracking }) => {
    if (obj.cargoTrackingDetails?.length) {
      const arrival = obj.cargoTrackingDetails.find(
        (tracking) =>
          (tracking?.cargoTrackingStatus?.value === cargoTrackingStatuses.DEPARTURE_V1 ||
            tracking?.cargoTrackingStatus?.value === cargoTrackingStatuses.DEPARTURE_V2) &&
          tracking?.eventStatus?.value === EventStatuses.A,
      );
      return arrival?.date ? helpers.dateFormat(arrival.date) : undefined;
    }
  })
  departure_date: Date;

  @Expose()
  @Transform(({ obj }: { obj: CargoTracking }) => {
    if (obj.cargoTrackingDetails?.length) {
      const arrival = [...obj.cargoTrackingDetails]
        .reverse()
        .find(
          (tracking) =>
            (tracking?.cargoTrackingStatus?.value === cargoTrackingStatuses.ARRIVAL_V1 ||
              tracking?.cargoTrackingStatus?.value === cargoTrackingStatuses.ARRIVAL_V2) &&
            tracking?.eventStatus?.value === EventStatuses.E,
        );
      return arrival?.date ? helpers.dateFormat(arrival.date) : undefined;
    }
  })
  planned_arrival_date: Date;

  @Expose()
  @Transform(({ obj }: { obj: CargoTracking }) => {
    if (obj.cargoTrackingDetails?.length) {
      const arrival = [...obj.cargoTrackingDetails]
        .reverse()
        .find(
          (tracking) =>
            (tracking?.cargoTrackingStatus?.value === cargoTrackingStatuses.ARRIVAL_V1 ||
              tracking?.cargoTrackingStatus?.value === cargoTrackingStatuses.ARRIVAL_V2) &&
            tracking?.eventStatus?.value === EventStatuses.A,
        );
      return arrival?.date ? helpers.dateFormat(arrival.date) : undefined;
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
  @Transform(() => seaLine)
  seaLine: typeof seaLine;

  @Expose()
  referenceId: number;

  @Expose({ groups: ['full_task_data'] })
  updated: boolean;

  @Exclude()
  cargoTracking: CargoTracking;

  @Expose({ groups: ['full_task_data'] })
  @Transform(({ obj }) => {
    return obj.cargoTracking ? plainToInstance(TrackingData, obj.cargoTracking) : undefined;
  })
  trackingData: TrackingData;
}
