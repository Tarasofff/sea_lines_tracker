import { Exclude, Expose, Transform, plainToInstance } from 'class-transformer';
import {
  EventClassifiers,
  EventStatuses,
  ShipmentLocationTypes,
  TransportationPhases,
} from 'src/app/tracking-data/constants';
import { Container, Task, TaskType } from 'src/database/entities';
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
  trackingNumber: string;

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
    const events = obj.container.at(0).event;
    if (events?.length) {
      const vesselDeparture = events.find(
        (event) =>
          event.shipmentLocationType.value === ShipmentLocationTypes.POL &&
          event.eventStatus.value === EventStatuses.VESSEL_DEPARTURE &&
          event.eventClassifier.value === EventClassifiers.PLANNED &&
          event.transportationPhase.value === TransportationPhases.EXPORT,
      );

      if (vesselDeparture?.date) {
        let date = vesselDeparture.date;
        if (String(vesselDeparture.date).includes('T')) {
          date = String(vesselDeparture.date).split('T').at(0);
        }
        return helpers.dateFormat(date);
      }
    }
  })
  planned_departure_date: Date;

  @Expose()
  @Transform(({ obj }: { obj: Task }) => {
    const events = obj.container.at(0).event;
    if (events?.length) {
      const vesselDeparture = events.find(
        (event) =>
          event.shipmentLocationType.value === ShipmentLocationTypes.POL &&
          event.eventStatus.value === EventStatuses.VESSEL_DEPARTURE &&
          event.eventClassifier.value === EventClassifiers.ACTUAL &&
          event.transportationPhase.value === TransportationPhases.EXPORT,
      );

      if (vesselDeparture?.date) {
        let date = vesselDeparture.date;
        if (String(vesselDeparture.date).includes('T')) {
          date = String(vesselDeparture.date).split('T').at(0);
        }
        return helpers.dateFormat(date);
      }
    }
  })
  departure_date: Date;

  @Expose()
  @Transform(({ obj }: { obj: Task }) => {
    const events = obj.container.at(0).event;
    if (events?.length) {
      const vesselArrival = [...events]
        .reverse()
        .find(
          (event) =>
            event.shipmentLocationType.value === ShipmentLocationTypes.POD &&
            event.eventStatus.value === EventStatuses.VESSEL_ARRIVAL &&
            event.eventClassifier.value === EventClassifiers.PLANNED &&
            event.transportationPhase.value === TransportationPhases.IMPORT,
        );

      if (vesselArrival?.date) {
        let date = vesselArrival.date;
        if (String(vesselArrival.date).includes('T')) {
          date = String(vesselArrival.date).split('T').at(0);
        }
        return helpers.dateFormat(date);
      }
    }
  })
  planned_arrival_date: Date;

  @Expose()
  @Transform(({ obj }: { obj: Task }) => {
    const events = obj.container.at(0).event;
    if (events?.length) {
      const vesselArrival = [...events]
        .reverse()
        .find(
          (event) =>
            event.shipmentLocationType.value === ShipmentLocationTypes.POD &&
            event.eventStatus.value === EventStatuses.VESSEL_ARRIVAL &&
            event.eventClassifier.value === EventClassifiers.ACTUAL &&
            event.transportationPhase.value === TransportationPhases.IMPORT,
        );

      if (vesselArrival?.date) {
        let date = vesselArrival.date;
        if (String(vesselArrival.date).includes('T')) {
          date = String(vesselArrival.date).split('T').at(0);
        }
        return helpers.dateFormat(date);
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

  @Expose()
  trackingNumber: string;

  @Exclude()
  type: TaskType;

  @Expose()
  @Transform(() => seaLine)
  seaLine: typeof seaLine;

  @Expose()
  referenceId: number;

  @Expose({ groups: ['full_task_data'] })
  updated: boolean;

  @Exclude()
  container: Container[];

  @Expose({ groups: ['full_task_data'] })
  @Transform(({ obj }: { obj: Task }) => {
    if (obj.container?.length) {
      return plainToInstance(TrackingData, obj);
    }
  })
  trackingData: TrackingData;
}
