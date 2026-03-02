import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import {
  CargoTracking,
  CargoTrackingDetails,
  CargoTrackingStatus,
  Container,
  EventStatus,
  EventStatusValue,
  EventStatuses,
  Location,
  Task,
  Vessel,
  Yard,
} from 'src/database/entities';
import { CargoTrackingListItem, CargoTrackingDetailsListItem } from 'src/libs/types';
import { EntityManager, Repository } from 'typeorm';
import { TrackingDataApiService } from '../api/tracking.data.api.service';
import helpers from 'src/core/helpers';

@Injectable()
export class TrackingDataService {
  constructor(
    @InjectRepository(EventStatus) private readonly eventStatusRepository: Repository<EventStatus>,
    @InjectRepository(Location) private readonly locationRepository: Repository<Location>,
    @InjectRepository(Yard) private readonly yardRepository: Repository<Yard>,
    @InjectRepository(Vessel) private readonly vesselRepository: Repository<Vessel>,
    @InjectRepository(CargoTrackingStatus)
    private readonly cargoTrackingStatusRepository: Repository<CargoTrackingStatus>,
    private readonly apiService: TrackingDataApiService,
  ) {}

  private async findOrSaveEventStatus(value: EventStatusValue) {
    const status = await this.eventStatusRepository.findOne({ where: { value } });
    if (status) return status;
    return this.eventStatusRepository.save({ value });
  }

  private async findOrSaveCargoTrackingStatus(value: string) {
    const status = await this.cargoTrackingStatusRepository.findOne({ where: { value } });
    if (status) return status;
    return this.cargoTrackingStatusRepository.save({ value });
  }

  private async findOrSaveLocation(value: string) {
    const location = await this.locationRepository.findOne({ where: { value } });
    if (location) return location;
    return this.locationRepository.save({ value });
  }

  private async findOrSaveYard(value: string) {
    const yard = await this.yardRepository.findOne({ where: { value } });
    if (yard) return yard;
    return this.yardRepository.save({ value });
  }

  private async findOrSaveVessel(value: string) {
    const vessel = await this.vesselRepository.findOne({ where: { value } });
    if (vessel) return vessel;
    return this.vesselRepository.save({ value });
  }

  private async saveContainer(
    container: CargoTrackingListItem,
    cargoTracking: CargoTracking,
    transaction: EntityManager,
  ) {
    return transaction.save(Container, {
      cargoTracking,
      trackingNumber: container.cntrNo,
      size: container?.cntrTpszNm,
      weight: container?.weight,
      copNo: container?.copNo,
      sealNo: container?.sealNo?.includes('***') ? null : container?.sealNo,
    });
  }

  private async saveCargoTrackingDetails(
    cargoTrackingDetails: CargoTrackingDetailsListItem,
    cargoTracking: CargoTracking,
    transaction: EntityManager,
  ) {
    const eventStatus = cargoTrackingDetails?.actTpCd
      ? await this.findOrSaveEventStatus(EventStatuses[cargoTrackingDetails.actTpCd.toUpperCase()])
      : null;
    const location = cargoTrackingDetails?.placeNm ? await this.findOrSaveLocation(cargoTrackingDetails.placeNm) : null;
    const yard = cargoTrackingDetails?.yardNm ? await this.findOrSaveYard(cargoTrackingDetails.yardNm) : null;
    const vessel = cargoTrackingDetails?.vslEngNm ? await this.findOrSaveVessel(cargoTrackingDetails.vslEngNm) : null;
    const cargoTrackingStatus = cargoTrackingDetails?.statusNm
      ? await this.findOrSaveCargoTrackingStatus(
          helpers
            .removeExtraSpaces(
              cargoTrackingDetails.statusNm.replace(cargoTrackingDetails.statusNm.match(/'([^']*)'/)?.at(0), ''),
            )
            .toLowerCase(),
        )
      : null;

    return transaction.save(CargoTrackingDetails, {
      cargoTracking,
      date: cargoTrackingDetails.eventDt,
      step: parseInt(cargoTrackingDetails.no),
      voyage: cargoTrackingDetails?.skdVoyNo,
      cargoTrackingStatus,
      eventStatus,
      location,
      yard,
      vessel,
    });
  }

  async saveCargoTracking(transaction: EntityManager, task: Task) {
    const trackingData = await this.apiService.getCargoTracking(task.trackingNumber);

    if (trackingData?.list?.length) {
      const firstContainer = trackingData.list.at(0);

      if (firstContainer?.cntrNo || firstContainer?.bkgNo || firstContainer?.copNo) {
        const cargoTrackingDetails = await this.apiService.getCargoTrackingDetails(
          firstContainer?.cntrNo,
          firstContainer?.bkgNo,
          firstContainer?.copNo,
        );

        if (cargoTrackingDetails?.list?.length) {
          const cargoTracking = await transaction.save(CargoTracking, {
            trackingNumber: firstContainer.bkgNo,
            billOfLading: firstContainer.blNo,
            task,
          });

          for (const container of trackingData.list) {
            const formattedContainerObject = helpers.replaceEmptyString<CargoTrackingListItem>(container);
            await this.saveContainer(formattedContainerObject, cargoTracking, transaction);
          }

          for (const details of cargoTrackingDetails.list) {
            const formattedCargoTrackingDetailsObject =
              helpers.replaceEmptyString<CargoTrackingDetailsListItem>(details);
            await this.saveCargoTrackingDetails(formattedCargoTrackingDetailsObject, cargoTracking, transaction);
          }
        }
      }
    }
  }
}
