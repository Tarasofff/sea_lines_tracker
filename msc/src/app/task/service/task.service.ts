import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { plainToInstance } from 'class-transformer';
import { Task } from 'src/database/entities/task/task.entity';
import { SynchronizerTask, TaskTypeValues, TaskTypes } from 'src/libs/types';
import { FindOneOptions, FindOptionsOrder, FindOptionsRelations, FindOptionsWhere, Repository } from 'typeorm';
import { TaskData } from '../dto/task.data.dto';
import { Cron, CronExpression } from '@nestjs/schedule';
import helpers from 'src/core/helpers';
import { TaskType } from 'src/database/entities';
import { TrackingDataService } from 'src/app/tracking-data/service/tracking-data/tracking.data.service';

@Injectable()
export class TaskService {
  constructor(
    @InjectRepository(Task) private readonly taskRepository: Repository<Task>,
    @InjectRepository(TaskType) private readonly taskTypeRepository: Repository<TaskType>,
    private readonly trackingDataService: TrackingDataService,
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
      const task = await this.findOne({ updated: false, isActive: true }, { type: true }, { id: 'DESC' });

      if (task) {
        switch (task.type.value) {
          case TaskTypes.BOOKING: {
            await this.trackingDataService.updateBookingTaskType(task.trackingNumber, task.id);
            break;
          }
          case TaskTypes.CONTAINER: {
            await this.trackingDataService.updateContainerTaskType(task.trackingNumber, task.id);
            break;
          }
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
    const task = await this.findOne(
      { id },
      {
        booking: {
          billOfLadings: {
            containers: {
              events: {
                intermediaryPortCalls: true,
              },
            },
          },
        },
        billOfLading: {
          containers: {
            events: {
              intermediaryPortCalls: true,
            },
          },
        },
      },
      {
        billOfLading: { containers: { events: { id: 'ASC', intermediaryPortCalls: { id: 'ASC' } } } },
      },
    );

    return plainToInstance(TaskData, task, { groups: ['full_task_data'] });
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
