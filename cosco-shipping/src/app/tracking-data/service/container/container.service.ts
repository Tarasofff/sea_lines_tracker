import { Injectable } from '@nestjs/common';
import {
  Api,
  AppConfig,
  BuildContainer,
  ContainerInfo,
  PreparedContainer,
  ResponseContainerData,
} from '../../../../libs/types';
import { ConfigService } from '@nestjs/config';
import { TrackingDataApiService } from '../api/api.service';
import helpers from 'src/core/helpers';

@Injectable()
export class ContainerService {
  private url: Api['url'];

  constructor(
    private readonly apiService: TrackingDataApiService,
    private readonly configService: ConfigService<AppConfig>,
  ) {
    this.url = this.configService.get<Api>('api').url;
  }
  async getContainerData(containerNumber: string): Promise<ResponseContainerData> {
    const eta = await this.apiService.getTrackingData(containerNumber, this.url.containerEta);
    const container = await this.apiService.getTrackingData<ContainerInfo>(containerNumber, this.url.container);
    if (!container?.containers?.length) return;

    return { eta, container: container.containers };
  }

  transformContainer(cnt: BuildContainer): PreparedContainer {
    const validateContainer = helpers.replaceEmptyString<BuildContainer>(cnt);
    return {
      containerNumber: validateContainer.containerNumber,
      status: validateContainer?.label,
      type: validateContainer?.containerType,
      date: validateContainer?.locationDateTime,
      location: validateContainer?.location,
      sealNumber: validateContainer?.sealNumber,
      transportation: validateContainer?.transportation,
      estimatedArrivalDate: validateContainer?.estimatedArrivalDate,
    };
  }
}
