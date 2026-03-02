import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { plainToInstance } from 'class-transformer';
import { Task } from 'src/database/entities/task/task.entity';
import { SynchronizerTask, TaskTypeValues } from 'src/libs/types';
import { FindOneOptions, FindOptionsOrder, FindOptionsRelations, FindOptionsWhere, Repository } from 'typeorm';
import { Cron, CronExpression } from '@nestjs/schedule';
import { TrackingDataService } from 'src/app/tracking-data/service/tracking-data/tracking.data.service';
import { TaskData } from '../dto/tracking.data.dto';
import { TaskType } from 'src/database/entities';
import { LogService } from 'src/app/logger/service/log/log.service';
import helpers from 'src/core/helpers';

@Injectable()
export class TaskService {
  constructor(
    @InjectRepository(Task) private readonly taskRepository: Repository<Task>,
    @InjectRepository(TaskType) private readonly taskTypeRepository: Repository<TaskType>,
    private readonly trackingDataService: TrackingDataService,
    private readonly loggerService: LogService,
  ) {}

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

  async setInactive(id: number) {
    return this.taskRepository.save({ id, isActive: false });
  }

  async onAppBootstrap() {
    for (;;) {
      const task = await this.findOne({ updated: false, isActive: true }, null, { id: 'DESC' });

      if (task) {
        try {
          await this.taskRepository.manager.transaction(async (transaction) => {
            await this.trackingDataService.saveCargoTracking(transaction, task);
            return transaction.save(Task, { id: task.id, updated: true, isActive: false });
          });
        } catch (error) {
          this.loggerService.error(error, task, `Processing task id: ${task.id} error`);
        }
      } else {
        await helpers.sleep(180000);
      }

      await helpers.sleep(helpers.getRandomNumberByRange(2000, 4000));
    }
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
    let task = await this.findOne(
      { id },
      {
        cargoTracking: {
          container: true,
          cargoTrackingDetails: { eventStatus: true, cargoTrackingStatus: true, vessel: true },
        },
      },
      { cargoTracking: { cargoTrackingDetails: { step: 'ASC' } } },
    );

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
