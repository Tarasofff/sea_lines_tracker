import { Injectable } from '@nestjs/common';
import { DeepPartial, EntityManager } from 'typeorm';
import { TrackingDataApiService } from '../api/tracking.data.api.service';
import {
  Container,
  RoutingInfo,
  Task,
  TerminalTypeTerminalName,
  TrackingData,
  TrackingDataBasicInfo,
} from 'src/database/entities';
import { BookingContainerInfoResponse, BookingResponse, ContainerResponse, RoutingInfoResponse } from 'src/libs/types';
import { terminalTypes } from '../../constants';
import { TrackingDataLibService } from '../tracking-data-lib/tracking.data.lib.service';

@Injectable()
export class TrackingDataService {
  constructor(
    private readonly trackingDataApiService: TrackingDataApiService,
    private readonly trackingDataLibService: TrackingDataLibService,
  ) {}

  private async saveContainers(
    transaction: EntityManager,
    trackingData: TrackingData,
    containerInfo: BookingContainerInfoResponse[],
  ) {
    for (const container of containerInfo) {
      if (container?.ctnrNo) {
        await transaction.save(Container, { trackingNumber: container.ctnrNo, trackingData });
      }
    }
  }

  private async findOrSaveTerminalTypeTerminalName(
    transaction: EntityManager,
    terminalName: string,
    terminalTypeName: string,
    trackingDataBasicInfo: TrackingDataBasicInfo,
  ) {
    const terminal = await this.trackingDataLibService.findOrSaveTerminal(terminalName);
    const terminalType = await this.trackingDataLibService.findOrSaveTerminalType(terminalTypeName);

    const terminalTypeTerminalName = await transaction.findOne(TerminalTypeTerminalName, {
      where: {
        terminal: { id: terminal.id },
        terminalType: { id: terminalType.id },
        trackingDataBasicInfo: { id: trackingDataBasicInfo.id },
      },
      relations: { terminal: true, terminalType: true, trackingDataBasicInfo: true },
    });
    if (terminalTypeTerminalName) return terminalTypeTerminalName;
    return transaction.save(TerminalTypeTerminalName, { terminal, terminalType, trackingDataBasicInfo });
  }

  private async saveBookingBasicInfo(transaction: EntityManager, data: BookingResponse, trackingData: TrackingData) {
    const basicInfoEntity: DeepPartial<TrackingDataBasicInfo> = {
      trackingData,
      vesselComn: data.basicInfo?.vesselComn,
      voyageCode: data.basicInfo?.voyageCode,
      onBoardDate: data.basicInfo?.obDate,
    };

    if (data.basicInfo?.vesselName) {
      const vessel = await this.trackingDataLibService.findOrSaveVessel(data.basicInfo.vesselName);
      basicInfoEntity.vessel = vessel;
    }

    const trackingDataBasicInfo = await transaction.save(TrackingDataBasicInfo, basicInfoEntity);

    for (const type of terminalTypes) {
      if (data.basicInfo[type]) {
        await this.findOrSaveTerminalTypeTerminalName(transaction, data.basicInfo[type], type, trackingDataBasicInfo);
      }
    }
  }

  private async getFullTrackingData(trackingNumber: string): Promise<BookingResponse> {
    const data = await this.trackingDataApiService.getTrackingData<BookingResponse | ContainerResponse>(trackingNumber);

    if (data?.returnTrackNo) {
      if (data?.blnoList?.length && !(data as BookingResponse)?.routingInfo?.length) {
        const billOfLading = data.blnoList.at(0)?.blno;

        if (billOfLading) {
          return this.getFullTrackingData(billOfLading);
        }
      }

      return data;
    }
  }

  private async saveRoutingInfo(
    transaction: EntityManager,
    routingInfo: RoutingInfoResponse[],
    trackingData: TrackingData,
  ) {
    for (const route of routingInfo) {
      const routingInfoEntity: DeepPartial<RoutingInfo> = {
        trackingData,
        seq: route?.seq,
        date: route?.dateTime,
      };

      if (route?.dateQlfr) {
        const routingStatus = await this.trackingDataLibService.findOrSaveRoutingStatus(route.dateQlfr);
        routingInfoEntity.routingStatus = routingStatus;
      }

      if (route?.picQlfr) {
        const routingStage = await this.trackingDataLibService.findOrSaveRoutingStage(route.picQlfr);
        routingInfoEntity.routingStage = routingStage;
      }

      await transaction.save(RoutingInfo, routingInfoEntity);
    }
  }

  async saveTrackingData(transaction: EntityManager, trackingNumber: string, task: Task) {
    const data = await this.getFullTrackingData(trackingNumber);

    if (data?.routingInfo?.length) {
      const trackingData = await transaction.save(TrackingData, { task, returnTrackNo: data.returnTrackNo });

      if (data?.basicInfo) {
        await this.saveBookingBasicInfo(transaction, data, trackingData);
      }

      if (data?.containerInfo?.length) {
        await this.saveContainers(transaction, trackingData, data.containerInfo);
      }

      await this.saveRoutingInfo(transaction, data.routingInfo, trackingData);
    }
  }
}
