import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Task } from 'src/database/entities/task/task.entity';
import {
  BillOfLadingInfo,
  ContainerInfo,
  EventDetail,
  IntermediaryPortCall,
  PreparedBillOfLading,
  PreparedContainer,
  PreparedDeepBillOfLading,
  PreparedDeepContainer,
  PreparedDeepEvent,
  PreparedEvent,
  PreparedIntermediaryPortCalls,
} from 'src/libs/types';
import { Repository } from 'typeorm';
import { TrackingDataApiService } from '../api/tracking.data.api.service';
import { ConsoleLoggerService } from 'src/app/logger/service/console-logger/console.logger.service';
import helpers from 'src/core/helpers';

@Injectable()
export class TrackingDataService {
  constructor(
    @InjectRepository(Task) private readonly taskRepository: Repository<Task>,
    private readonly apiService: TrackingDataApiService,
    private readonly loggerService: ConsoleLoggerService,
  ) {}

  private transformIpc(ipc: IntermediaryPortCall): PreparedIntermediaryPortCalls {
    return {
      locationName: ipc?.LocationName,
      country: ipc?.Country,
      estimatedDepartureTime: ipc?.Etd,
      estimatedArrivalTime: ipc?.Eta,
    };
  }

  private transformEvent(event: EventDetail): PreparedEvent {
    return {
      date: event?.Date,
      location: event?.Location,
      description: event.Description,
    };
  }

  private transformCascadeContainer(cnt: ContainerInfo): PreparedDeepContainer {
    const extractContainer: PreparedContainer = {
      containerNumber: cnt.ContainerNumber,
      portOfDeliveryEtaDate: cnt?.PodEtaDate,
      containerType: cnt?.ContainerType,
      latestMove: cnt?.LatestMove,
    };
    return {
      ...helpers.replaceEmptyString<PreparedContainer>(extractContainer),
      events: cnt?.Events?.length
        ? cnt.Events.reduce(
            (eventInitial: PreparedDeepEvent[], event) =>
              event?.Description
                ? eventInitial.push({
                    ...this.transformEvent(event),
                    intermediaryPortCalls: event?.IntermediaryPortCalls?.length
                      ? event.IntermediaryPortCalls.reduce(
                          (ipcInitial: PreparedIntermediaryPortCalls[], ipc) =>
                            ipcInitial.push({
                              ...this.transformIpc(ipc),
                            }) && ipcInitial,
                          [],
                        )
                      : [],
                  }) && eventInitial
                : eventInitial,
            [],
          )
        : [],
    };
  }

  private transformCascadeBl(bl: BillOfLadingInfo): PreparedDeepBillOfLading {
    const extractBl: PreparedBillOfLading = {
      billOfLadingNumber: bl.BillOfLadingNumber || null,
      shippedFrom: bl?.GeneralTrackingInfo?.ShippedFrom,
      shippedTo: bl?.GeneralTrackingInfo?.ShippedTo,
      portOfLoad: bl?.GeneralTrackingInfo?.PortOfLoad,
      portOfDischarge: bl?.GeneralTrackingInfo?.PortOfDischarge,
      finalPortOfDeliveryEtaDate: bl?.GeneralTrackingInfo?.FinalPodEtaDate,
    };
    return {
      ...helpers.replaceEmptyString<PreparedBillOfLading>(extractBl),
      containers: bl?.ContainersInfo?.length
        ? bl.ContainersInfo.reduce(
            (cntInitial: PreparedDeepContainer[], cnt) =>
              cnt?.ContainerNumber ? cntInitial.push(this.transformCascadeContainer(cnt)) && cntInitial : cntInitial,
            [],
          )
        : [],
    };
  }

  async updateBookingTaskType(bookingNumber: string, taskId: number) {
    try {
      const trackingMode = '1';
      const bookingResponse = await this.apiService.getTrackingData(bookingNumber, trackingMode);
      let bookingData: { bookingNumber: string; billOfLadings: PreparedDeepBillOfLading[] } = null;

      if (
        bookingResponse?.IsSuccess &&
        bookingResponse?.Data &&
        bookingResponse?.Data?.TrackingNumber &&
        bookingResponse?.Data?.BillOfLadings?.length
      ) {
        const billOfLadings = bookingResponse.Data.BillOfLadings.reduce((blList: PreparedDeepBillOfLading[], bl) => {
          blList.push(this.transformCascadeBl(bl));
          return blList;
        }, []);

        if (billOfLadings.length) {
          const prepareBooking = {
            bookingNumber: bookingResponse.Data.TrackingNumber,
          };
          bookingData = { ...prepareBooking, billOfLadings };
        }
      }

      await this.taskRepository.save({ id: taskId, updated: true, booking: bookingData, isActive: false });
    } catch (error) {
      this.loggerService.error(error, null, `Update task id: ${taskId} by BOOKING: ${bookingNumber} error`);
    }
  }

  async updateContainerTaskType(containerNumber: string, taskId: number) {
    try {
      const trackingMode = '0';
      const containerResponse = await this.apiService.getTrackingData(containerNumber, trackingMode);
      let billOfLadingData: PreparedDeepBillOfLading = null;

      if (
        containerResponse?.IsSuccess &&
        containerResponse?.Data &&
        containerResponse?.Data?.TrackingNumber &&
        containerResponse?.Data?.BillOfLadings?.length
      ) {
        const extractBl = containerResponse.Data.BillOfLadings.at(0);

        const prepareData = this.transformCascadeBl(extractBl);
        billOfLadingData = prepareData;
      }

      await this.taskRepository.save({ id: taskId, updated: true, billOfLading: billOfLadingData, isActive: false });
    } catch (error) {
      this.loggerService.error(error, null, `Update task id: ${taskId} by CONTAINER: ${containerNumber} error`);
    }
  }
}
