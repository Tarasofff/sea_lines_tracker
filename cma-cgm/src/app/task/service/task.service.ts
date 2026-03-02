import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { plainToInstance } from 'class-transformer';
import { Task } from 'src/database/entities/task/task.entity';
import { SynchronizerTask, TaskTypeValues } from 'src/libs/types';
import {
  FindOneOptions,
  FindOptionsOrder,
  FindOptionsRelations,
  FindOptionsWhere,
  In,
  LessThan,
  Repository,
} from 'typeorm';
import { Cron, CronExpression } from '@nestjs/schedule';
import helpers from 'src/core/helpers';
import { ConsoleLoggerService } from 'src/app/logger/service/console-logger/console.logger.service';
import {
  EventClassifiers,
  EventStatuses,
  EventTypes,
  ShipmentLocationTypes,
  TransportationPhases,
} from 'src/app/tracking-data/constants';
import { TaskData } from '../dto/task.dto';
import { TrackingDataService } from 'src/app/tracking-data/service/tracking-data/tracking.data.service';
import { TaskType } from 'src/database/entities';

@Injectable()
export class TaskService {
  constructor(
    @InjectRepository(Task) private readonly taskRepository: Repository<Task>,
    @InjectRepository(TaskType) private readonly taskTypeRepository: Repository<TaskType>,
    private readonly loggerService: ConsoleLoggerService,
    private readonly trackingDataService: TrackingDataService,
  ) {}

  async onAppBootstrap() {
    let id: number = null;

    for (;;) {
      const where = id ? { updated: false, id: LessThan(id), isActive: true } : { updated: false, isActive: true };
      const task = await this.findOne(where, null, { id: 'DESC' });

      if (task) {
        try {
          await this.taskRepository.manager.transaction(async (transaction) => {
            await this.trackingDataService.saveTrackingData(transaction, task);
            await transaction.save(Task, { id: task.id, updated: true, isActive: false });
          });

          id = null;
        } catch (error) {
          if (error?.response?.status === 429) {
            await helpers.sleep(15000);

            id = task.id;
          } else {
            this.loggerService.error(error, task, 'Task processing error');
          }
        }
      } else {
        id = null;
        await helpers.sleep(180000);
      }

      await helpers.sleep(helpers.getRandomNumberByRange(2000, 4000));
    }
  }

  async setInactive(id: number) {
    return this.taskRepository.save({ id, isActive: false });
  }

  private async findOrSaveTaskType(value: TaskTypeValues) {
    const taskType = await this.taskTypeRepository.findOne({ where: { value } });
    if (taskType) return taskType;
    return this.taskTypeRepository.save({ value });
  }

  async saveTask(synchronizerTask: SynchronizerTask) {
    const type = await this.findOrSaveTaskType(synchronizerTask.type);

    const task = await this.taskRepository.save({ ...synchronizerTask, type });

    return plainToInstance(TaskData, task);
  }

  async findOne(
    where: FindOptionsWhere<Task>,
    relations: FindOptionsRelations<Task> = {},
    order: FindOptionsOrder<Task> = {},
    options: FindOneOptions<Task> = {},
  ) {
    return this.taskRepository.findOne({ where, relations, order, ...options });
  }

  async getTask(id: number) {
    let task = await this.findOne({ id }, { container: true });

    if (task.container?.length) {
      task = await this.findOne(
        {
          id,
          container: {
            event: {
              shipmentLocationType: { value: In([ShipmentLocationTypes.POD, ShipmentLocationTypes.POL]) },
              eventStatus: { value: In([EventStatuses.VESSEL_ARRIVAL, EventStatuses.VESSEL_DEPARTURE]) },
              eventClassifier: { value: In([EventClassifiers.ACTUAL, EventClassifiers.PLANNED]) },
              transportationPhase: { value: In([TransportationPhases.EXPORT, TransportationPhases.IMPORT]) },
              eventType: { value: EventTypes.TRANSPORT },
            },
          },
        },
        {
          container: {
            event: {
              eventStatus: true,
              shipmentLocationType: true,
              transportationPhase: true,
              eventType: true,
              eventClassifier: true,
              transport: { transportMode: true, location: true, vessel: true },
            },
          },
        },
        { container: { event: { id: 'DESC' }, id: 'ASC' } },
      );
    }

    return plainToInstance(TaskData, task, { groups: ['full_task_data'] });
  }

  @Cron(CronExpression.EVERY_12_HOURS)
  async autoClearingOutdatedData() {
    await this.taskRepository
      .createQueryBuilder()
      .delete()
      .where("updated_at < NOW() - INTERVAL '7 day'")
      .andWhere('updated = :updated', { updated: true })
      .execute();
  }
}
