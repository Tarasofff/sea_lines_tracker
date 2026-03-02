import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { ConsoleLoggerService } from 'src/app/logger/service/console-logger/console.logger.service';
import { TaskService } from 'src/app/task/service/task.service';
import { Task } from 'src/database/entities';
import { PreparedDeepBookingData, PreparedContainer, BuildContainer } from 'src/libs/types';
import { Repository } from 'typeorm';
import { BookingService } from '../booking/booking.service';
import { ContainerService } from '../container/container.service';

@Injectable()
export class TrackingDataService {
  constructor(
    @InjectRepository(Task) private readonly taskRepository: Repository<Task>,
    private readonly bookingService: BookingService,
    private readonly containerService: ContainerService,
    private readonly loggerService: ConsoleLoggerService,
  ) {}

  private isValidTrackingNumber(trackingNumber: string) {
    const regex = /[^A-Za-z 0-9]/g;
    return !regex.test(trackingNumber);
  }

  async saveBooking(bookingNumber: string, taskId: number) {
    try {
      let bookingData: PreparedDeepBookingData = null;
      if (bookingNumber && this.isValidTrackingNumber(bookingNumber)) {
        const bookingResponse = await this.bookingService.getBookingData(bookingNumber);

        if (bookingResponse) {
          bookingData = this.bookingService.transformCascadeBookingData(bookingResponse);
        }
      }

      await this.taskRepository.save({ id: taskId, updated: true, booking: bookingData, isActive: false });
    } catch (error) {
      this.loggerService.error(
        error,
        `[${TaskService.name}|${this.saveBooking.name}]`,
        `Update task by booking id: ${taskId}, tracking number: ${bookingNumber} error`,
      );
    }
  }

  async saveContainer(containerNumber: string, taskId: number) {
    try {
      let containerData: PreparedContainer = null;

      if (containerNumber && this.isValidTrackingNumber(containerNumber)) {
        const containerResponse = await this.containerService.getContainerData(containerNumber);

        if (containerResponse) {
          const extractContainer = containerResponse.container.at(0);
          const extractStatus = extractContainer?.containerCircleStatus?.at(0);

          if (extractContainer?.container?.containerNumber || extractStatus?.containerNumber) {
            const buildContainer: BuildContainer = {
              containerNumber: extractContainer.container?.containerNumber || extractStatus?.containerNumber,
              label: extractStatus?.containerNumberStatus || extractContainer.container?.label,
              containerType: extractContainer.container?.containerType,
              locationDateTime: extractStatus?.timeOfIssue || extractContainer.container?.locationDateTime,
              location: extractStatus?.location || extractContainer.container?.location,
              sealNumber: extractContainer.container?.sealNumber,
              transportation: extractStatus?.transportation || extractContainer.container?.transportation,
              estimatedArrivalDate: containerResponse?.eta,
            };

            containerData = this.containerService.transformContainer(buildContainer);
          }
        }
      }

      await this.taskRepository.save({ id: taskId, updated: true, container: containerData, isActive: false });
    } catch (error) {
      this.loggerService.error(
        error,
        `[${TaskService.name}|${this.saveBooking.name}]`,
        `Update task by container id: ${taskId}, tracking number: ${containerNumber} error`,
      );
    }
  }
}
