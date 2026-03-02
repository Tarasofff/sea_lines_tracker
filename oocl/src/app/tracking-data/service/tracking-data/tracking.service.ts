import { Injectable } from '@nestjs/common';
import {
  Container,
  ContainerRouting,
  ContainerRoutingType,
  ContainerTimeIndicatorType,
  Location,
  Task,
} from 'src/database/entities';
import { TrackingDataApiService } from '../api/tracking.data.api.service';
import { EntityManager, Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { ApiContainer, RoutingTypes, RoutingTypeValues, TaskTypeValues, TaskTypes } from 'src/libs/types';

@Injectable()
export class TrackingDataService {
  constructor(
    @InjectRepository(Location) private readonly locationRepository: Repository<Location>,
    @InjectRepository(ContainerRoutingType)
    private readonly containerRoutingTypeRepository: Repository<ContainerRoutingType>,
    @InjectRepository(ContainerTimeIndicatorType)
    private readonly containerTimeIndicatorTypeRepository: Repository<ContainerTimeIndicatorType>,
    private readonly trackingDataApiService: TrackingDataApiService,
  ) {}

  private async saveLocation(name: string) {
    const location = await this.locationRepository.findOne({ where: { name } });
    if (location) return location;
    return this.locationRepository.save({ name });
  }

  private isValidTrackingNumber(trackingNumber: string, type: TaskTypeValues) {
    const containerNumberRootRegex = /(?<![A-Z])[A-Z]{3,4}(?![A-Z])/;
    const containerNumberPrefixRegex = /(^|\D)\d{7}(\D|$)/;
    const bookingNumberLength = 10;

    const isValidBooking =
      Number(trackingNumber) && trackingNumber.length === bookingNumberLength && type === TaskTypes.BOOKING;
    const isValidContainerNumber =
      containerNumberRootRegex.test(trackingNumber) &&
      containerNumberPrefixRegex.test(trackingNumber) &&
      type === TaskTypes.CONTAINER;

    return isValidBooking || isValidContainerNumber;
  }

  private async saveContainer(transaction: EntityManager, task: Task, container: ApiContainer) {
    const trackingNumber = container.containerNumber.replaceAll('-', '');
    return transaction.save(Container, { trackingNumber, fullTrackingNumber: container.containerNumber, task });
  }

  private async saveContainerRoutingType(value: RoutingTypeValues) {
    const routingType = await this.containerRoutingTypeRepository.findOne({ where: { value } });
    if (routingType) return routingType;
    return this.containerRoutingTypeRepository.save({ value });
  }

  private async saveContainerTimeIndicatorType(value: string) {
    const formattedTimeIndicator = value.replaceAll(/[()]/g, '').toLowerCase();
    const indicatorType = await this.containerTimeIndicatorTypeRepository.findOne({
      where: { value: formattedTimeIndicator },
    });
    if (indicatorType) return indicatorType;
    return this.containerTimeIndicatorTypeRepository.save({ value: formattedTimeIndicator });
  }

  private async saveContainerRouting(
    transaction: EntityManager,
    container: Container,
    date: string,
    port: string,
    containerTimeIndicatorType: string,
    containerRoutingType: RoutingTypeValues,
  ) {
    const type = await this.saveContainerRoutingType(containerRoutingType);
    const location = await this.saveLocation(port);
    const timeIndicatorType = await this.saveContainerTimeIndicatorType(containerTimeIndicatorType);

    return transaction.save(ContainerRouting, { container, date, type, location, timeIndicatorType });
  }

  async saveTrackingData(transaction: EntityManager, task: Task) {
    const isValidTrackingNumber = this.isValidTrackingNumber(task.trackingNumber, task.type.value);
    if (isValidTrackingNumber) {
      const trackingData = await this.trackingDataApiService.getTrackingData(task.trackingNumber, task.type.value);

      const containers = trackingData?.result?.searchResultRecord?.containers;
      if (containers?.length) {
        for (const container of containers) {
          if (container?.containerNumber) {
            const savedContainer = await this.saveContainer(transaction, task, container);
            if (container?.routing) {
              if (
                container.routing?.lastPOD &&
                container.routing?.lastPODTime &&
                container.routing?.lastPODTimeIndicator
              ) {
                await this.saveContainerRouting(
                  transaction,
                  savedContainer,
                  container.routing.lastPODTime,
                  container.routing.lastPOD,
                  container.routing.lastPODTimeIndicator,
                  RoutingTypes.POD,
                );
              }
              if (
                container.routing?.firstPOL &&
                container.routing?.firstPOLTime &&
                container.routing?.firstPOLTimeIndicator
              ) {
                await this.saveContainerRouting(
                  transaction,
                  savedContainer,
                  container.routing.firstPOLTime,
                  container.routing.firstPOL,
                  container.routing.firstPOLTimeIndicator,
                  RoutingTypes.POL,
                );
              }
            }
          }
        }
      }
    }
  }
}
