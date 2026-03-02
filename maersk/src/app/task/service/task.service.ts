import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Task } from 'src/database/entities/task/task.entity';
import { AppConfig, ParsedData, ParserOptions, SynchronizerTask, TaskTypeValues } from 'src/libs/types';
import { FindOptionsOrder, FindOptionsRelations, FindOptionsWhere, Repository } from 'typeorm';
import { plainToInstance } from 'class-transformer';
import { TaskData } from '../dto';
import { Cron, CronExpression } from '@nestjs/schedule';
import { TaskType } from 'src/database/entities/task-type/task.type.entity';
import { Page, Browser } from 'puppeteer';
import helpers from 'src/core/helpers';
import { BrowserService } from 'src/app/parser/service/browser/browser.service';
import { ParserService } from 'src/app/parser/service/parser/parser.service';
import { ConsoleLoggerService } from 'src/app/logger/service/console-logger/console.logger.service';
import { ActionsService } from 'src/app/parser/service/actions/actions.service';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class TaskService {
  private selectors: ParserOptions['config']['html']['selectors'];

  constructor(
    @InjectRepository(Task) private readonly taskRepository: Repository<Task>,
    @InjectRepository(TaskType) private readonly taskTypeRepository: Repository<TaskType>,
    private readonly parserService: ParserService,
    private readonly browserService: BrowserService,
    private readonly loggerService: ConsoleLoggerService,
    private readonly actionsService: ActionsService,
    private readonly configService: ConfigService<AppConfig>,
  ) {
    this.selectors = this.configService.get<ParserOptions>('parserOptions').config.html.selectors;
  }

  private async findOrSaveTaskType(value: TaskTypeValues) {
    const taskType = await this.taskTypeRepository.findOne({ where: { value } });
    if (taskType) return taskType;
    return this.taskTypeRepository.save({ value });
  }

  async setInactive(id: number) {
    return this.taskRepository.save({ id, isActive: false });
  }

  async saveTask(synchronizerTask: SynchronizerTask) {
    const type = await this.findOrSaveTaskType(synchronizerTask.type);

    const task = await this.taskRepository.save({ ...synchronizerTask, type });

    return plainToInstance(TaskData, task);
  }

  async findOne(where: FindOptionsWhere<Task>, relations?: FindOptionsRelations<Task>, order?: FindOptionsOrder<Task>) {
    return this.taskRepository.findOne({ where, relations, order });
  }

  async getTask(id: number) {
    const task = await this.findOne(
      { id },
      {
        containers: {
          locations: {
            events: true,
          },
        },
      },
      {
        containers: {
          locations: {
            id: 'ASC',
            events: { id: 'ASC' },
          },
        },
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

  private async processingTask(page: Page, task: Task) {
    const containers = await this.parserService.parse(page, task.trackingNumber);

    let containerData: ParsedData[] = null;

    if (containers?.length) {
      containerData = containers;
    }

    return await this.taskRepository.save({ id: task.id, updated: true, containers: containerData, isActive: false });
  }

  async onAppBootstrap() {
    let page: Page = null;
    let browser: Browser = null;

    for (;;) {
      const task = await this.findOne({ updated: false, isActive: true }, null, { id: 'DESC' });

      try {
        if (task) {
          if (!page) {
            browser = await this.browserService.getBrowser();
            const incognito = await browser.createIncognitoBrowserContext();
            page = await this.browserService.openPage(incognito);

            await this.actionsService.click(page, this.selectors.banner.cookieAcceptBanner).catch(() => null);
          }

          const html = await page.content();
          if (html?.includes('we are dealing with an unexpected error') || html?.includes('HTTP ERROR')) {
            if (browser) {
              await browser.close();
            }

            browser = null;
            page = null;

            await helpers.delay(30000);
          } else {
            await this.processingTask(page, task);
          }
        } else {
          if (browser) {
            await browser.close();
          }

          browser = null;
          page = null;

          await helpers.delay(180000);
        }
      } catch (error) {
        this.loggerService.error(
          error,
          null,
          `Processing task id: ${task.id} by tracking number: "${task.trackingNumber}" error`,
        );
      }

      await helpers.delay(helpers.getRandomNumberByRange(4000, 6000));
    }
  }
}
