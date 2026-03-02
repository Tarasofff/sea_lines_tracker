import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Task } from 'src/database/entities/task/task.entity';
import { SynchronizerTask, TaskTypeValue } from 'src/libs/types';
import { FindOneOptions, FindOptionsOrder, FindOptionsRelations, FindOptionsWhere, Repository } from 'typeorm';
import { Cron, CronExpression } from '@nestjs/schedule';
import helpers from 'src/core/helpers';
import { TaskType } from 'src/database/entities';
import { TrackingDataService } from 'src/app/tracking-data/service/tracking-data/tracking.data.service';
import { AuthorizationService } from 'src/app/authorization/service/authorization.service';
import { LogService } from 'src/app/logger/service/log/log.service';
import { plainToInstance } from 'class-transformer';
import { TaskData } from '../dto/task.data.dto';

@Injectable()
export class TaskService {
  constructor(
    @InjectRepository(Task) private readonly taskRepository: Repository<Task>,
    @InjectRepository(TaskType) private readonly taskTypeRepository: Repository<TaskType>,
    private readonly trackingDataService: TrackingDataService,
    private readonly authorizationService: AuthorizationService,
    private readonly loggerService: LogService,
  ) {}

  private async findOrSaveTaskType(value: TaskTypeValue) {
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

  async setInactive(id: number) {
    return this.taskRepository.save({ id, isActive: false });
  }

  async getTask(id: number) {
    const task = await this.findOne(
      { id },
      { trackingData: { container: true, routingInfo: { routingStage: true, routingStatus: true } } },
      { trackingData: { container: { id: 'ASC' }, routingInfo: { id: 'ASC' } } },
    );

    return plainToInstance(TaskData, task, { groups: ['full_task_data'] });
  }

  async onAppBootstrap() {
    for (;;) {
      await this.authorizationService.saveSeaLineApiUser();

      const task = await this.findOne({ updated: false, isActive: true }, null, { id: 'DESC' });

      if (task) {
        try {
          await this.taskRepository.manager.transaction(async (transaction) => {
            await this.trackingDataService.saveTrackingData(transaction, task.trackingNumber, task);
            await transaction.save(Task, { id: task.id, updated: true, isActive: false });
          });
        } catch (error) {
          this.loggerService.error(error, task, 'Task processing error');
        }
      } else {
        await helpers.sleep(180000);
      }

      await helpers.sleep(helpers.getRandomNumberByRange(2000, 4000));
    }
  }

  @Cron(CronExpression.EVERY_12_HOURS)
  async autoClearingOutdatedTasks() {
    await this.taskRepository
      .createQueryBuilder()
      .delete()
      .where("updated_at < NOW() - INTERVAL '7 day'")
      .andWhere('updated = :updated', { updated: true })
      .execute();
  }
}
