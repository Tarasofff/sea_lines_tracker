import { Injectable } from '@nestjs/common';
import {
  Booking,
  BookingStatus,
  Container,
  DeliveryInfo,
  DischargeInfo,
  LoadingInfo,
  Location,
  ReceiptInfo,
  Task,
  Vessel,
} from 'src/database/entities';
import { TrackingDataApiService } from '../api/tracking.data.api.service';
import { EntityManager, Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { BookingResponse, BookingContainersResponse, TaskTypes, ContainerResponse } from 'src/libs/types';
import helpers from 'src/core/helpers';

@Injectable()
export class TrackingDataService {
  constructor(
    @InjectRepository(BookingStatus) private readonly bookingStatusRepository: Repository<BookingStatus>,
    @InjectRepository(Location) private readonly locationRepository: Repository<Location>,
    @InjectRepository(Vessel) private readonly vesselRepository: Repository<Vessel>,
    private readonly trackingDataApiService: TrackingDataApiService,
  ) {}

  private async saveLocation(name: string) {
    const location = await this.locationRepository.findOne({ where: { name } });
    if (location) return location;
    return this.locationRepository.save({ name });
  }

  private async saveBookingStatus(value: string) {
    const bookingStatus = await this.bookingStatusRepository.findOne({ where: { value } });
    if (bookingStatus) return bookingStatus;
    return this.bookingStatusRepository.save({ value });
  }

  private async saveVessel(value: string) {
    const vessel = await this.vesselRepository.findOne({ where: { value } });
    if (vessel) return vessel;
    return this.vesselRepository.save({ value });
  }

  private async saveReceiptInfo(transaction: EntityManager, bookingData: BookingResponse) {
    let location: Location = null;

    if (bookingData?.RCT_NAME) {
      location = await this.saveLocation(bookingData.RCT_NAME);
    }

    return transaction.save(ReceiptInfo, { location, cutOffDate: bookingData?.RCT_CUT_OFF });
  }

  private async saveLoadingInfo(transaction: EntityManager, bookingData: BookingResponse) {
    let location: Location = null;

    if (bookingData?.POL) {
      location = await this.saveLocation(bookingData.POL);
    }

    return transaction.save(LoadingInfo, {
      location,
      cutOffDate: bookingData?.POL_CUT_OFF,
      issueDate: bookingData?.POL_BL_ISSUE,
      eta: bookingData?.POL_ETA,
      etd: bookingData?.POL_ETD,
    });
  }

  private async saveDischargeInfo(transaction: EntityManager, bookingData: BookingResponse) {
    let location: Location = null;

    if (bookingData?.POD) {
      location = await this.saveLocation(bookingData.POD);
    }

    return transaction.save(DischargeInfo, { location, eta: bookingData?.POD_ETA });
  }

  private async saveDeliveryInfo(transaction: EntityManager, bookingData: BookingResponse) {
    let location: Location = null;

    if (bookingData?.POD) {
      location = await this.saveLocation(bookingData.POD);
    }

    return transaction.save(DeliveryInfo, {
      location,
      eta: bookingData?.DLY_ETA,
      amendDeadline: bookingData?.DLY_MF_DEADLINE,
    });
  }

  private async saveContainer(transaction: EntityManager, task: Task) {
    const containerResponse = await this.trackingDataApiService.getBookingOrContainer<ContainerResponse[]>(
      task.trackingNumber,
      task.type.value,
    );

    if (containerResponse.data?.rows?.length && containerResponse.data.success) {
      const container = containerResponse.data.rows.at(0);

      if (container?.CNTR_NO) {
        const formattedContainerResponse = helpers.formatObjectStringValues<ContainerResponse>(container);
        const booking = await transaction.save(Booking, { task, voyage: formattedContainerResponse?.VSLVOY });

        await transaction.save(Container, {
          booking,
          trackingNumber: formattedContainerResponse.CNTR_NO,
          size: formattedContainerResponse?.SIZE_FULL_NAME || formattedContainerResponse?.SIZE,
          vgm: formattedContainerResponse?.VGM,
          estimatedDateOfArrival: formattedContainerResponse?.NEWEST_DATE,
        });
      }
    }
  }

  private async saveBooking(transaction: EntityManager, task: Task) {
    const bookingResponse = await this.trackingDataApiService.getBookingOrContainer<BookingResponse[]>(
      task.trackingNumber,
      task.type.value,
    );

    if (
      bookingResponse.data?.rows?.length &&
      bookingResponse.data?.rows?.at(0)?.BKG_NO &&
      bookingResponse.data.success
    ) {
      const formattedBookingResponse = helpers.formatObjectStringValues<BookingResponse>(
        bookingResponse.data.rows.at(0),
      );
      const receiptInfo = await this.saveReceiptInfo(transaction, formattedBookingResponse);
      const loadingInfo = await this.saveLoadingInfo(transaction, formattedBookingResponse);
      const dischargeInfo = await this.saveDischargeInfo(transaction, formattedBookingResponse);
      const deliveryInfo = await this.saveDeliveryInfo(transaction, formattedBookingResponse);

      let status: BookingStatus = null;
      if (formattedBookingResponse?.BKG_STS) {
        status = await this.saveBookingStatus(formattedBookingResponse.BKG_STS);
      }

      let vessel: Vessel = null;
      if (formattedBookingResponse?.VSL) {
        vessel = await this.saveVessel(formattedBookingResponse.VSL);
      }

      const booking = await transaction.save(Booking, {
        task,
        deliveryInfo,
        dischargeInfo,
        loadingInfo,
        receiptInfo,
        status,
        vessel,
        trackingNumber: formattedBookingResponse?.BKG_NO,
        voyage: formattedBookingResponse?.VOY,
        stowageCode: formattedBookingResponse?.STW_CODE,
        documentNumber: formattedBookingResponse?.DOC_NO,
      });

      if (bookingResponse.cookie) {
        const containerResponse = await this.trackingDataApiService.getContainerDataByBooking(bookingResponse.cookie);

        if (containerResponse?.rows?.length && containerResponse?.success) {
          for (const container of containerResponse.rows) {
            const formattedContainerResponse = helpers.formatObjectStringValues<BookingContainersResponse>(container);

            await transaction.save(Container, {
              booking,
              trackingNumber: formattedContainerResponse.CNTR_NO,
              size: formattedContainerResponse?.CNTR_SIZE_FULL_NAME || formattedContainerResponse?.CNTR_SIZE,
              grossWeight: formattedContainerResponse?.CNTR_GW,
              vgm: formattedContainerResponse?.CNTR_VGM,
              quantity: formattedContainerResponse?.CNTR_QTY,
              measurement: formattedContainerResponse?.CNTR_MSMT,
              pickUpDepotDate: formattedContainerResponse?.CNTR_MS_DATE,
              fullInDepotDate: formattedContainerResponse?.CNTR_EL_DATE,
            });
          }
        }
      }
    }
  }

  async saveTrackingData(transaction: EntityManager, task: Task) {
    switch (task.type.value) {
      case TaskTypes.BOOKING: {
        return this.saveBooking(transaction, task);
      }
      case TaskTypes.CONTAINER: {
        return this.saveContainer(transaction, task);
      }
    }
  }
}
