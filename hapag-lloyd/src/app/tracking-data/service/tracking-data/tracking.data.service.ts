import { Injectable } from '@nestjs/common';
import helpers from 'src/core/helpers';
import {
  DeepContainerData,
  BuildContainer,
  PreparedSchedule,
  ScheduleData,
  EEntry,
  PreparedContainer,
  TraceByBookingResponse,
} from 'src/libs/types';
import { TrackingDataApiService } from '../api/tracking.data.api.service';
import { ConsoleLoggerService } from 'src/app/logger/service/console-logger/console.logger.service';
import { InjectRepository } from '@nestjs/typeorm';
import { Task } from 'src/database/entities';
import { Repository } from 'typeorm';

@Injectable()
export class TrackingDataService {
  constructor(
    @InjectRepository(Task) private readonly taskRepository: Repository<Task>,
    private readonly apiService: TrackingDataApiService,
    private readonly loggerService: ConsoleLoggerService,
  ) {}

  buildBooking(booking: TraceByBookingResponse) {
    return {
      bookingNumber:
        booking['soapenv:Envelope']['soapenv:Body']['NS0:traceByBookingResponse']['NS0:ePlannedShipment'][
          'NS0:idNumber'
        ]._text,
    };
  }

  buildContainer(entry: EEntry | BuildContainer): PreparedContainer {
    return {
      containerNumber:
        (entry as BuildContainer)?.containerNumber ||
        helpers.trimString(entry?.['NS0:eLineContainer']?.['NS0:containerNumber']?._text),
      type:
        entry?.['NS0:eLineContainer']?.['NS0:contTypeGroup']?._text ||
        entry?.['NS0:eContainerDescription']?.['NS0:sizeGroupCode']?._text,
      date: entry?.['NS0:eLineEvent']?.['NS0:date']?._text,
      placeOfActivity:
        entry?.['NS0:eLineActualLocation']?.['NS0:businessLocationName']?._text ||
        entry?.['NS0:eLastEventLine']?.['NS0:string255']?._text,
      status: entry?.['NS0:eLineEvent']?.['NS0:string32']?._text || (entry as BuildContainer)?.status,
      documentNo:
        entry?.['NS0:eLineDocument']?.['NS0:documentNo']?._text ||
        entry?.['NS0:eDocumentNo']?.['NS0:documentNo']?._text,
    };
  }

  buildSchedule(scheduleList: ScheduleData[]): PreparedSchedule[] {
    return scheduleList.reduce((initList, schedule) => {
      return schedule?.['NS0:eLineOperation']?.['NS0:string32']?._text
        ? initList.push({
            date:
              (schedule?.['NS0:eLineDate']?.['NS0:plannedArrDate']?._text || '') +
              'T' +
              (schedule?.['NS0:eLineDate']?.['NS0:plannedArrTime']?._text || ''),
            status: schedule['NS0:eLineOperation']['NS0:string32']?._text,
            placeOfActivity: schedule?.['NS0:eLineLocation']?.['NS0:businessLocationName']?._text,
            transport: schedule?.['NS0:eLineVessel']?.['NS0:longName']?._text,
            voyage: schedule?.['NS0:eLineVoyage']?.['NS0:scheduleVoyageNo']?._text,
          }) && initList
        : initList;
    }, []);
  }

  async updateBookingTaskType(bookingNumber: string, taskId: number) {
    try {
      const bookingResponse = await this.apiService.getBooking(bookingNumber);

      const msg =
        bookingResponse?.['soapenv:Envelope']?.['soapenv:Body']?.['NS0:traceByBookingResponse']?.['NS0:eMsg']?.[
          'NS0:msgTxt'
        ]?._text?.toLowerCase();

      if (
        !msg?.includes('ok') &&
        !msg?.includes('not found') &&
        !msg?.includes('given number') &&
        !msg?.includes('no data found for search criteria')
      ) {
        throw { taskId, bookingResponse };
      }

      let bookingData: { bookingNumber: string; containers: DeepContainerData[] } = null;

      if (
        bookingResponse['soapenv:Envelope']?.['soapenv:Body']?.['NS0:traceByBookingResponse']?.[
          'NS0:ePlannedShipment'
        ]?.['NS0:idNumber']?._text &&
        bookingResponse?.['soapenv:Envelope']?.['soapenv:Body']?.['NS0:traceByBookingResponse']?.['NS0:eList']?.[
          'NS0:eEntry'
        ]
      ) {
        const containersList = helpers.convertObjectToArray<
          (typeof bookingResponse)['soapenv:Envelope']['soapenv:Body']['NS0:traceByBookingResponse']['NS0:eList']['NS0:eEntry']
        >(bookingResponse['soapenv:Envelope']['soapenv:Body']['NS0:traceByBookingResponse']['NS0:eList']['NS0:eEntry']);
        const preparedContainersList: DeepContainerData[] = [];

        if (containersList.length) {
          for await (const cnt of containersList) {
            const cntNo = cnt?.['NS0:eLineContainer']?.['NS0:containerNumber']?._text;
            if (cntNo) {
              const containerResponse = await this.apiService.getContainer(cntNo, bookingNumber);
              const scheduleList =
                containerResponse?.['soapenv:Envelope']?.['soapenv:Body']?.['NS0:traceByContainerResponse']?.[
                  'NS0:EGrpTracingDataList'
                ]?.['NS0:eGrpTracingData'];

              if (scheduleList?.length) {
                const prepareScheduleList = this.buildSchedule(scheduleList);
                preparedContainersList.push({
                  ...this.buildContainer(cnt),
                  schedule: prepareScheduleList,
                });
              }
            }
          }
          bookingData = { ...this.buildBooking(bookingResponse), containers: preparedContainersList };
        }
      }
      await this.taskRepository.save({ id: taskId, updated: true, booking: bookingData, isActive: false });
    } catch (error) {
      this.loggerService.error(error, null, ` Update task id: ${taskId} by BOOKING: ${bookingNumber} error`);
    }
  }

  async updateContainerTaskType(containerNumber: string, taskId: number) {
    try {
      const containerResponse = await this.apiService.getContainer(containerNumber);

      const msg =
        containerResponse?.['soapenv:Envelope']?.['soapenv:Body']?.['NS0:traceByContainerResponse']?.['NS0:eMsg']?.[
          'NS0:msgTxt'
        ]?._text?.toLowerCase();

      if (
        !msg?.includes('ok') &&
        !msg?.includes('not found') &&
        !msg?.includes('given number') &&
        !msg?.includes('no data found for search criteria')
      ) {
        throw { taskId, containerResponse };
      }

      let containerData: DeepContainerData = null;

      const scheduleList =
        containerResponse?.['soapenv:Envelope']?.['soapenv:Body']?.['NS0:traceByContainerResponse']?.[
          'NS0:EGrpTracingDataList'
        ]?.['NS0:eGrpTracingData'];
      if (scheduleList?.length) {
        const prepareScheduleList = this.buildSchedule(scheduleList);

        const buildContainer: BuildContainer = {
          containerNumber,
          status: prepareScheduleList.at(-1).status,
          ...containerResponse['soapenv:Envelope']['soapenv:Body']['NS0:traceByContainerResponse'],
        };
        containerData = {
          ...this.buildContainer(buildContainer),
          schedule: prepareScheduleList,
        };
      }

      await this.taskRepository.save({ id: taskId, updated: true, container: containerData, isActive: false });
    } catch (error) {
      this.loggerService.error(error, null, `Update task id: ${taskId} by CONTAINER: ${containerNumber} error`);
    }
  }
}
