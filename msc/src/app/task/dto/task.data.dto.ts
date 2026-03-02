import { Exclude, Expose, Transform, plainToInstance } from 'class-transformer';
import { BillOfLading, Booking, Container } from 'src/database/entities';
import { Task } from 'src/database/entities/task/task.entity';
import helpers from 'src/core/helpers';
import { format, parseISO, isAfter } from 'date-fns';
import { seaLine } from 'src/core/constants';

class TrackingData {
  @Exclude()
  id: number;

  @Exclude()
  createdAt: Date;

  @Exclude()
  updatedAt: Date;

  @Exclude()
  billOfLadingNumber: string;

  @Exclude()
  shippedFrom: string;

  @Exclude()
  shippedTo: string;

  @Exclude()
  portOfLoad: string;

  @Exclude()
  portOfDischarge: string;

  @Exclude()
  containers: Container[];

  @Exclude()
  finalPortOfDeliveryEtaDate: string;

  @Expose()
  @Transform(({ obj }: { obj: BillOfLading }) => {
    if (obj?.containers?.length === 1) {
      return obj.containers.at(0).containerNumber;
    }
  })
  container_number: string;

  @Expose()
  @Transform(({ obj }: { obj: BillOfLading }) => {
    const filterByShippedFromDepartureLocation = obj.containers
      .at(0)
      .events.filter((event) => event.location === obj.portOfLoad);

    const date = (
      filterByShippedFromDepartureLocation.length ? filterByShippedFromDepartureLocation : obj.containers.at(0).events
    )
      .reverse()
      .find((event) => event.description.includes('Estimated Time of Dep'))?.date;
    if (date) {
      return helpers.dateFormat(date);
    }
  })
  planned_departure_date: Date;

  @Expose()
  @Transform(({ obj }: { obj: BillOfLading }) => {
    const filterByShippedFromDepartureLocation = obj.containers
      .at(0)
      .events.filter((event) => event.location === obj.portOfLoad);

    const date = (
      filterByShippedFromDepartureLocation.length ? filterByShippedFromDepartureLocation : obj.containers.at(0).events
    )
      .reverse()
      .find((event) => event.description.includes('Export Loaded on Vessel'))?.date;
    if (date) {
      return helpers.dateFormat(date);
    }
  })
  departure_date: Date;

  @Expose()
  @Transform(({ obj }: { obj: BillOfLading }) => {
    const date = obj.containers.at(0).portOfDeliveryEtaDate;
    if (date) {
      return helpers.dateFormat(date);
    }
  })
  planned_arrival_date: Date;

  @Expose()
  @Transform(({ obj }: { obj: BillOfLading }) => {
    const filterByShippedToArrivalLocation = obj.containers
      .at(0)
      .events.filter((event) => event.location === obj.portOfDischarge);

    const date = (
      filterByShippedToArrivalLocation.length ? filterByShippedToArrivalLocation : obj.containers.at(0).events
    ).find((event) => event.description.includes('Import Discharged from Vessel'))?.date;

    if (date) {
      return helpers.dateFormat(date);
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
  billOfLading: BillOfLading;

  @Exclude()
  booking: Booking;

  @Expose({ groups: ['full_task_data'] })
  @Transform(({ obj }: { obj: Task }) => {
    switch (true) {
      case !!obj?.booking: {
        return plainToInstance(TrackingData, obj.booking.billOfLadings.at(0));
      }
      case !!obj?.billOfLading: {
        return plainToInstance(TrackingData, obj.billOfLading);
      }
    }
  })
  trackingData: TrackingData;
}
