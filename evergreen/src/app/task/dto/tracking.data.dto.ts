import { Exclude, Expose, Transform, plainToInstance } from 'class-transformer';
import {
  Booking,
  BookingStatus,
  Container,
  DeliveryInfo,
  DischargeInfo,
  LoadingInfo,
  ReceiptInfo,
  Task,
  TaskType,
  Vessel,
} from 'src/database/entities';
import helpers from 'src/core/helpers';
import { isAfter, parseISO } from 'date-fns';
import { seaLine } from 'src/core/constants';
import { TaskTypes } from 'src/libs/types';

class BookingDto {
  @Exclude()
  id: number;

  @Exclude()
  createdAt: Date;

  @Exclude()
  updatedAt: Date;

  @Exclude()
  trackingNumber: string;

  @Exclude()
  voyage: string;

  @Exclude()
  stowageCode: string;

  @Exclude()
  documentNumber: string;

  @Exclude()
  receiptInfo: ReceiptInfo;

  @Exclude()
  loadingInfo: LoadingInfo;

  @Exclude()
  deliveryInfo: DeliveryInfo;

  @Exclude()
  dischargeInfo: DischargeInfo;

  @Exclude()
  status: BookingStatus;

  @Exclude()
  vessel: Vessel;

  @Exclude()
  container: Container[];

  @Expose()
  @Transform(({ obj }: { obj: Booking }) => {
    if (obj.container?.length === 1) {
      return obj.container.at(0).trackingNumber;
    }
  })
  container_number: string;

  @Expose()
  @Transform(({ obj }: { obj: Booking }) => {
    if (obj.loadingInfo?.etd) {
      return helpers.dateFormat(obj.loadingInfo.etd);
    }
  })
  planned_departure_date: Date;

  @Expose()
  @Transform(({ obj }: { obj: Booking }) => {
    if (obj.loadingInfo?.etd) {
      const dateFormat = helpers.dateFormat(obj.loadingInfo.etd);
      const currentDateFormat = helpers.dateFormat(new Date());
      const dateFormatISO = parseISO(dateFormat);
      const currentDateFormatISO = parseISO(currentDateFormat);
      if (isAfter(currentDateFormatISO, dateFormatISO)) {
        return dateFormat;
      }
    }
  })
  departure_date: Date;

  @Expose()
  @Transform(({ obj }: { obj: Booking }) => {
    if (obj.dischargeInfo?.eta) {
      return helpers.dateFormat(obj.dischargeInfo.eta);
    }
  })
  planned_arrival_date: Date;

  @Expose()
  @Transform(({ obj }: { obj: Booking }) => {
    if (obj.dischargeInfo?.eta) {
      const dateFormat = helpers.dateFormat(obj.dischargeInfo.eta);
      const currentDateFormat = helpers.dateFormat(new Date());
      const dateFormatISO = parseISO(dateFormat);
      const currentDateFormatISO = parseISO(currentDateFormat);
      if (isAfter(currentDateFormatISO, dateFormatISO)) {
        return dateFormat;
      }
    }
  })
  arrival_date: Date;
}

class ContainerDTO {
  @Exclude()
  id: number;

  @Exclude()
  createdAt: Date;

  @Exclude()
  updatedAt: Date;

  @Exclude()
  trackingNumber: string;

  @Exclude()
  size: string;

  @Exclude()
  estimatedDateOfArrival: string;

  @Exclude()
  grossWeight: string;

  @Exclude()
  vgm: string;

  @Exclude()
  quantity: string;

  @Exclude()
  measurement: string;

  @Exclude()
  pickUpDepotDate: string;

  @Exclude()
  fullInDepotDate: string;

  @Exclude()
  booking: Booking;

  @Expose()
  @Transform(({ obj }: { obj: Container }) => obj.trackingNumber)
  container_number: string;

  @Expose()
  planned_departure_date: Date;

  @Expose()
  departure_date: Date;

  @Expose()
  @Transform(({ obj }: { obj: Container }) => {
    if (obj.estimatedDateOfArrival) {
      return helpers.dateFormat(obj.estimatedDateOfArrival);
    }
  })
  planned_arrival_date: Date;

  @Expose()
  @Transform(({ obj }: { obj: Container }) => {
    if (obj.estimatedDateOfArrival) {
      const dateFormat = helpers.dateFormat(obj.estimatedDateOfArrival);
      const currentDateFormat = helpers.dateFormat(new Date());
      const dateFormatISO = parseISO(dateFormat);
      const currentDateFormatISO = parseISO(currentDateFormat);
      if (isAfter(currentDateFormatISO, dateFormatISO)) {
        return dateFormat;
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
  @Transform(() => seaLine)
  seaLine: typeof seaLine;

  @Expose()
  trackingNumber: string;

  @Expose()
  referenceId: number;

  @Expose({ groups: ['full_task_data'] })
  updated: boolean;

  @Exclude()
  booking: Booking;

  @Expose({ groups: ['full_task_data'] })
  @Transform(({ obj }: { obj: Task }) => {
    if (obj.booking && obj.type.value === TaskTypes.BOOKING) {
      return plainToInstance(BookingDto, obj.booking);
    }

    if (obj.booking?.container?.length && obj.type.value === TaskTypes.CONTAINER) {
      return plainToInstance(ContainerDTO, obj.booking.container.at(0));
    }
  })
  trackingData: BookingDto;
}
