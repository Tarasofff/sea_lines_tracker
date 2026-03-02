import { Injectable } from '@nestjs/common';
import { BlRouteDeliveryInfo, BlRouteDeliveryType, CargoTracking, PortType, Task } from 'src/database/entities';
import { EntityManager, Repository } from 'typeorm';
import { TrackingDataApiService } from '../api/tracking.data.api.service';
import { InjectRepository } from '@nestjs/typeorm';
import { ContainerType } from 'src/database/entities/tracking-data/container-type/container.type.entity';
import {
  ApiDeliveryInfo,
  ApiResponseActivity,
  ApiResponseBlRouteLeg,
  ApiResponseContainer,
  BlRoutingDeliveryTypeValues,
  BlRoutingDeliveryTypes,
} from 'src/libs/types';
import { Container } from 'src/database/entities/tracking-data/container/container.entity';
import { RoutingStatus } from 'src/database/entities/tracking-data/routing-status/routing.status.entity';
import { Vessel } from 'src/database/entities/tracking-data/vessel/vessel.entity';
import { RoutingDetails } from 'src/database/entities/tracking-data/routing-details/routing.details.entity';
import { Country } from 'src/database/entities/tracking-data/country/country.entity';
import { Port } from 'src/database/entities/tracking-data/port/port.entity';
import { BlRouteLegs } from 'src/database/entities/tracking-data/bl-route-legs/bl.route.legs.entity';

@Injectable()
export class TrackingDataService {
  constructor(
    private readonly trackingDataApiService: TrackingDataApiService,
    @InjectRepository(ContainerType) private readonly containerTypeRepository: Repository<ContainerType>,
    @InjectRepository(RoutingStatus) private readonly routingStatusRepository: Repository<RoutingStatus>,
    @InjectRepository(Vessel) private readonly vesselRepository: Repository<Vessel>,
    @InjectRepository(Country) private readonly countryRepository: Repository<Country>,
    @InjectRepository(Port) private readonly portRepository: Repository<Port>,
    @InjectRepository(PortType) private readonly portTypeRepository: Repository<PortType>,
    @InjectRepository(BlRouteDeliveryType)
    private readonly blRouteDeliveryTypeRepository: Repository<BlRouteDeliveryType>,
  ) {}

  private async saveContainerType(value: string) {
    const containerType = await this.containerTypeRepository.findOne({ where: { value } });
    if (containerType) return containerType;
    return this.containerTypeRepository.save({ value });
  }

  private async saveRoutingStatus(value: string) {
    const status = await this.routingStatusRepository.findOne({ where: { value } });
    if (status) return status;
    return this.routingStatusRepository.save({ value });
  }

  private async saveVessel(name: string) {
    const status = await this.vesselRepository.findOne({ where: { name } });
    if (status) return status;
    return this.vesselRepository.save({ name });
  }

  private async saveCountry(name: string) {
    const country = await this.countryRepository.findOne({ where: { name } });
    if (country) return country;
    return this.countryRepository.save({ name });
  }

  private async savePort(name: string, country: Country) {
    const port = await this.portRepository.findOne({
      where: { name, country: { id: country.id } },
      relations: { country: true },
    });
    if (port) return port;

    return this.portRepository.save({ name, country });
  }

  private async saveBlRouteDeliveryType(value: BlRoutingDeliveryTypeValues) {
    const type = await this.blRouteDeliveryTypeRepository.findOne({ where: { value } });
    if (type) return type;
    return this.blRouteDeliveryTypeRepository.save({ value });
  }

  private async savePortType(value: string) {
    const type = await this.portTypeRepository.findOne({
      where: { value },
    });
    if (type) return type;
    return this.portTypeRepository.save({ value });
  }

  private async saveRouting(transaction: EntityManager, container: Container, routing: ApiResponseActivity) {
    let status: RoutingStatus = null;
    if (routing?.activityDesc) {
      status = await this.saveRoutingStatus(routing.activityDesc);
    }

    let vessel: Vessel = null;
    if (routing?.vesselName) {
      vessel = await this.saveVessel(routing.vesselName);
    }

    let country: Country = null;
    if (routing?.countryFromName) {
      country = await this.saveCountry(routing.countryFromName);
    }

    let port: Port = null;
    if (routing?.countryFromName && routing?.placeFromDesc) {
      port = await this.savePort(routing?.placeFromDesc, country);
    }

    return transaction.save(RoutingDetails, {
      date: routing?.activityDateTz?.dateTime,
      voyage: routing?.voyage,
      container,
      status,
      vessel,
      port,
    });
  }

  private async saveContainer(
    transaction: EntityManager,
    cargoTracking: CargoTracking,
    container: ApiResponseContainer,
  ) {
    let type: ContainerType = null;
    if (container?.cargoType) {
      type = await this.saveContainerType(container.cargoType);
    }

    const trackingNumber = container.unitPrefix.trim() + container.unitNo.trim();

    return transaction.save(Container, { cargoTracking, type, trackingNumber });
  }

  private async saveBlRouteLegsDeliveryInfo(
    transaction: EntityManager,
    blRouteLegs: BlRouteLegs,
    deliveryInfo: ApiDeliveryInfo,
    deliveryTypeName: BlRoutingDeliveryTypeValues,
  ) {
    const country = await this.saveCountry(deliveryInfo.countryName);
    const port = await this.savePort(deliveryInfo.portName, country);
    const portType = await this.savePortType(deliveryInfo.portTypeName);
    const deliveryType = await this.saveBlRouteDeliveryType(deliveryTypeName);

    return transaction.save(BlRouteDeliveryInfo, { blRouteLegs, port, deliveryType, portType });
  }

  private async saveBlRouteLegs(
    transaction: EntityManager,
    cargoTracking: CargoTracking,
    apiBlRouteLeg: ApiResponseBlRouteLeg,
  ) {
    let vessel: Vessel = null;
    if (apiBlRouteLeg?.vesselName) {
      vessel = await this.saveVessel(apiBlRouteLeg.vesselName);
    }

    const blRouteLeg = await transaction.save(BlRouteLegs, {
      cargoTracking,
      vessel,
      voyage: apiBlRouteLeg?.voyage,
      actualArrivalDateTZ: apiBlRouteLeg?.actualArrivalDateTZ?.dateTime,
      arrivalDateTZ: apiBlRouteLeg?.arrivalDateTz?.dateTime,
      sailingDateTz: apiBlRouteLeg?.sailingDateTz?.dateTime,
    });

    if (apiBlRouteLeg?.countryNameFrom && apiBlRouteLeg?.portNameFrom && apiBlRouteLeg?.portFromType) {
      await this.saveBlRouteLegsDeliveryInfo(
        transaction,
        blRouteLeg,
        {
          countryName: apiBlRouteLeg.countryNameFrom,
          portTypeName: apiBlRouteLeg.portFromType,
          portName: apiBlRouteLeg.portNameFrom,
        },
        BlRoutingDeliveryTypes.FROM,
      );
    }

    if (apiBlRouteLeg?.countryNameTo && apiBlRouteLeg?.portNameTo && apiBlRouteLeg?.portToType) {
      await this.saveBlRouteLegsDeliveryInfo(
        transaction,
        blRouteLeg,
        {
          countryName: apiBlRouteLeg.countryNameTo,
          portTypeName: apiBlRouteLeg.portNameTo,
          portName: apiBlRouteLeg.portToType,
        },
        BlRoutingDeliveryTypes.TO,
      );
    }

    return blRouteLeg;
  }

  async saveTrackingData(transaction: EntityManager, task: Task) {
    const trackingData = await this.trackingDataApiService.getTrackingData(task.trackingNumber);

    const apiContainerList = trackingData?.consignmentDetails?.consContainerList;
    const apiBlList = trackingData?.blRouteLegs;

    if (apiContainerList?.length && apiBlList?.length) {
      const cargoTracking = await transaction.save(CargoTracking, {
        task,
        finalETADate: trackingData?.finalETA?.etaValue?.dateTime,
        agreedETADate: trackingData?.agreedETA?.etaValue?.dateTime,
      });

      for (const apiContainer of apiContainerList) {
        if (apiContainer?.unitPrefix && apiContainer?.unitNo) {
          const container = await this.saveContainer(transaction, cargoTracking, apiContainer);
          if (apiContainer?.unitActivityList?.length) {
            for (const routing of apiContainer?.unitActivityList) {
              await this.saveRouting(transaction, container, routing);
            }
          }
        }
      }

      for (const bl of apiBlList) {
        await this.saveBlRouteLegs(transaction, cargoTracking, bl);
      }
    }
  }
}
