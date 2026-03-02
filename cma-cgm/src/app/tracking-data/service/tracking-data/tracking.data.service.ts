import { Injectable } from '@nestjs/common';
import { Task } from 'src/database/entities';
import { EntityManager } from 'typeorm';
import { referenceType } from '../../constants';
import { TrackingDataApiService } from '../api/api.service';
import { EventRepositoryService } from '../event/event.repository.service';

@Injectable()
export class TrackingDataService {
  constructor(
    private readonly eventRepositoryService: EventRepositoryService,
    private readonly apiService: TrackingDataApiService,
  ) {}

  async saveTrackingData(transaction: EntityManager, task: Task) {
    const trackingData = await this.apiService.getTrackingData(task.trackingNumber);

    if (trackingData?.length) {
      for (const event of trackingData) {
        if (event?.equipmentReference) {
          const container = await this.eventRepositoryService.saveContainer(
            transaction,
            event.equipmentReference,
            task,
          );
          await this.eventRepositoryService.saveEvent(transaction, event, container);
        } else if (event?.references?.length) {
          for (const reference of event.references) {
            if (reference?.referenceType === referenceType && reference?.referenceValue) {
              const container = await this.eventRepositoryService.saveContainer(
                transaction,
                reference.referenceValue,
                task,
              );
              await this.eventRepositoryService.saveEvent(transaction, event, container);
            }
          }
        }
      }
    }
  }
}
