import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { TrackingDataApiService } from '../api/api.service';
import { ContainerService } from '../container/container.service';
import helpers from 'src/core/helpers';
import {
  ActualShipmentPic,
  Api,
  AppConfig,
  ContainerData,
  PreparedBooking,
  PreparedContainer,
  PreparedDeepBookingData,
  PreparedSchedule,
  ResponseBookingData,
  TrackingInfo,
} from 'src/libs/types';

@Injectable()
export class BookingService {
  private url: Api['url'];

  constructor(
    private readonly apiService: TrackingDataApiService,
    private readonly configService: ConfigService<AppConfig>,
    private readonly containerService: ContainerService,
  ) {
    this.url = this.configService.get<Api>('api').url;
  }

  async getBookingData(bookingNumber: string): Promise<ResponseBookingData> {
    const booking = await this.apiService.getTrackingData<TrackingInfo>(bookingNumber, this.url.booking);
    if (
      !booking ||
      !booking?.trackingPath?.trackingGroupReferenceCode ||
      !booking.actualShipment ||
      !booking.actualShipmentPic
    )
      return;

    const containersList = await this.apiService.getTrackingData<ContainerData[]>(
      bookingNumber,
      this.url.containersList,
    );
    if (!containersList || !containersList.length) return;

    return { booking, containers: containersList };
  }

  private transformScheduleData(scheduleList: ActualShipmentPic[]): PreparedSchedule[] {
    return scheduleList.reduce((readyList: PreparedSchedule[], schedule) => {
      if (schedule.vesselName) {
        const validateSchedule = helpers.replaceEmptyString<ActualShipmentPic>(schedule);
        readyList.push({
          vessel: validateSchedule.vesselName,
          voyage: validateSchedule?.voyageNo,
          actualArrivalDate: validateSchedule?.actualArrivalDate,
          actualDepartureDate: validateSchedule?.actualDepartureDate,
          actualDischargeDate: validateSchedule?.actualDischargeDate,
          actualShippingDate: validateSchedule?.actualShippingDate,
          expectedDateOfDeparture: validateSchedule?.expectedDateOfDeparture,
          estimatedArrivalDate: validateSchedule?.estimatedDateOfArrival,
          portOfDischarge: validateSchedule?.portOfDischarge,
          portOfLoading: validateSchedule?.portOfLoading,
          location: validateSchedule?.location,
          service: validateSchedule?.service,
          transType: validateSchedule?.transType,
        });
      }
      return readyList;
    }, []);
  }

  transformCascadeBookingData(bookingResponse: ResponseBookingData): PreparedDeepBookingData {
    const schedulesList = bookingResponse.booking?.actualShipment || bookingResponse.booking?.actualShipmentPic;
    const validateBooking = helpers.replaceEmptyString<TrackingInfo>(bookingResponse.booking);
    const booking = {
      bookingNumber: validateBooking.trackingPath.trackingGroupReferenceCode,
      vessel: validateBooking.trackingPath?.vslNme,
      voyage: validateBooking.trackingPath?.voyNumber,
      portOfLoading: validateBooking.trackingPath?.pol,
      portOfDestination: validateBooking.trackingPath?.pod,
      expectedDate: validateBooking.trackingPath?.cgoAvailTm,
      trackingGroupReferenceCode: validateBooking.trackingPath?.trackingGroupReferenceCode,
    };

    const preparedContainers = bookingResponse.containers.reduce((initList: PreparedContainer[], cnt) => {
      if (cnt?.containerNumber) {
        initList.push(this.containerService.transformContainer(cnt));
      }
      return initList;
    }, []);
    let preparedSchedule: PreparedSchedule[] = [];

    if (schedulesList?.length) {
      preparedSchedule = this.transformScheduleData(
        bookingResponse.booking?.actualShipment || bookingResponse.booking?.actualShipmentPic,
      );
    }
    return { ...booking, schedules: preparedSchedule, containers: preparedContainers };
  }
}
