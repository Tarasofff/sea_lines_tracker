import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Task } from 'src/database/entities/app/task/task.entity';
import { AppConfig, DefaultLimits, SynchronizerTask, TaskProcessingOptions, TaskTypeValues } from 'src/libs/types';
import { FindOneOptions, FindOptionsOrder, FindOptionsRelations, FindOptionsWhere, Repository } from 'typeorm';
import { Cron, CronExpression } from '@nestjs/schedule';
import helpers from 'src/core/helpers';
import { ConsoleLoggerService } from 'src/app/logger/service/console-logger/console.logger.service';
import { TaskType } from 'src/database/entities';
import { TrackingDataService } from 'src/app/tracking-data/service/tracking-data/tracking.data.service';
import { TaskDataDto } from '../dto/tracking.data.dto';
import { plainToInstance } from 'class-transformer';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class TaskService {
  private processingDelayRangeMs: DefaultLimits;

  constructor(
    @InjectRepository(Task) private readonly taskRepository: Repository<Task>,
    @InjectRepository(TaskType) private readonly taskTypeRepository: Repository<TaskType>,
    private readonly loggerService: ConsoleLoggerService,
    private readonly trackingDataService: TrackingDataService,
    private readonly configService: ConfigService<AppConfig>,
  ) {
    this.processingDelayRangeMs =
      this.configService.get<TaskProcessingOptions>('taskProcessingOptions').processingDelayRangeMs;
  }

  async onAppBootstrap() {
    for (;;) {
      const task = await this.findOne({ updated: false, isActive: true }, { type: true }, { id: 'DESC' });

      if (task) {
        try {
          await this.taskRepository.manager.transaction(async (transaction) => {
            await this.trackingDataService.saveTrackingData(transaction, task);
            await transaction.save(Task, { id: task.id, updated: true, isActive: false });
          });
        } catch (error) {
          this.loggerService.error(error, task, `Processing task id: ${task.id} error`);
        }
      } else {
        await helpers.delay(180000);
      }

      await helpers.delay(
        helpers.getRandomNumberByRange(this.processingDelayRangeMs.min, this.processingDelayRangeMs.max),
      ); // limit req/min
    }
  }

  private async findOrSaveTaskType(value: TaskTypeValues) {
    const taskType = await this.taskTypeRepository.findOne({ where: { value } });
    if (taskType) return taskType;
    return this.taskTypeRepository.save({ value });
  }

  async saveTask(synchronizerTask: SynchronizerTask) {
    const type = await this.findOrSaveTaskType(synchronizerTask.type);

    const task = await this.taskRepository.save({ ...synchronizerTask, type });

    return plainToInstance(TaskDataDto, task);
  }

  async findOne(
    where: FindOptionsWhere<Task>,
    relations: FindOptionsRelations<Task> = {},
    order: FindOptionsOrder<Task> = {},
    options: FindOneOptions<Task> = {},
  ) {
    return this.taskRepository.findOne({ where, relations, order, ...options });
  }

  async setInactive(id: number) {
    return this.taskRepository.save({ id, isActive: false });
  }

  async getTask(id: number) {
    const task = await this.findOne(
      { id },
      {
        cargoTracking: {
          container: { routingDetails: { status: true } },
        },
        type: true,
      },
      { cargoTracking: { container: { routingDetails: { id: 'ASC' } } } },
    );

    return plainToInstance(TaskDataDto, task, { groups: ['full_task_data'] });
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
