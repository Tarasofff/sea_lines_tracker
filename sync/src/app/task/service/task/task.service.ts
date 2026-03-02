import { Bots, BotCredentials, BotTask, NodeCredentials, SeaLineDomains, Task, TaskType } from 'src/database/entities';
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import {
  BotTaskRequest,
  CrmDeal,
  FilteredDealBySeaLineBot,
  FullBotTaskData,
  ReadyTrackingData,
  TaskTypes,
  TaskTypeValues,
  FilteredDealByType,
} from '@types';
import { Repository, EntityManager, Not, In } from 'typeorm';
import { CrmNodeApiService } from 'src/app/crm/service/crm-node-api/crm.node.api.service';
import helpers from 'src/core/helpers';
import { Cron, CronExpression } from '@nestjs/schedule';
import { ConsoleLoggerService } from 'src/app/logger/service/console-logger/console.logger.service';
import { CrmNodeService } from 'src/app/crm/service/crm-node/crm.node.service';
import { TaskLogsService } from '../task-logs/task.logs.service';
import { patternTypeCompliance } from 'src/app/bots/constants';
import { BotApiService } from 'src/app/bots/service/bot-api/bot.api.service';
import { PatternService } from 'src/app/bots/service/pattern/pattern.service';

@Injectable()
export class TaskService {
  constructor(
    @InjectRepository(Task) private readonly taskRepository: Repository<Task>,
    @InjectRepository(Bots) private readonly botRepository: Repository<Bots>,
    @InjectRepository(BotTask) private readonly botTaskRepository: Repository<BotTask>,
    @InjectRepository(TaskType) private readonly taskTypeRepository: Repository<TaskType>,
    private readonly crmNodeApiService: CrmNodeApiService,
    private readonly loggerService: ConsoleLoggerService,
    private readonly botApiService: BotApiService,
    private readonly patternService: PatternService,
    private readonly crmNodeService: CrmNodeService,
    private readonly taskLogsService: TaskLogsService,
  ) {}

  private async finOrSaveTaskType(value: TaskTypeValues) {
    const taskType = await this.taskTypeRepository.findOne({ where: { value } });
    if (taskType) return taskType;
    return this.taskTypeRepository.save({ value });
  }

  async findOneRandomTask() {
    return this.taskRepository
      .createQueryBuilder('task')
      .leftJoinAndSelect('task.botTask', 'botTask')
      .leftJoinAndSelect('task.type', 'type')
      .leftJoinAndSelect('task.nodeCredentials', 'nodeCredentials')
      .leftJoinAndSelect('botTask.botCredentials', 'botCredentials')
      .leftJoinAndSelect('botCredentials.bot', 'bot')
      .where('task.isComplete = :isComplete', { isComplete: false })
      .andWhere('nodeCredentials.isActive = :isActive', { isActive: true })
      .andWhere('bot.isActive = :isActive', { isActive: true })
      .orderBy('RANDOM()')
      .getOne();
  }

  private async addAllActiveBotsInDeal(crmDeal: FilteredDealByType): Promise<FilteredDealBySeaLineBot> {
    const activeBots = await this.botRepository.find({
      where: { isActive: true },
      relations: { botCredentials: true },
    });

    return {
      trackingNumber: crmDeal.trackingNumber,
      referenceId: crmDeal.referenceId,
      seaLineCompanyWebsite: crmDeal.seaLineCompanyWebsite,
      type: crmDeal.type,
      botCredentialsIds: activeBots.map((bot) => bot.botCredentials.id),
    };
  }

  private async filterDealByBotPattern(crmDeal: FilteredDealByType): Promise<FilteredDealBySeaLineBot> {
    const patterns = await this.patternService.findPatterns(crmDeal.trackingNumber);

    const deal: FilteredDealBySeaLineBot = {
      trackingNumber: crmDeal.trackingNumber,
      referenceId: crmDeal.referenceId,
      seaLineCompanyWebsite: crmDeal.seaLineCompanyWebsite,
      type: crmDeal.type,
      botCredentialsIds: patterns.map((pattern) => pattern.bot.botCredentials.id),
    };

    return deal.botCredentialsIds.length ? deal : this.addAllActiveBotsInDeal(crmDeal);
  }

  private async filterDealsBySeaLineBot(deals: FilteredDealByType[], transaction: EntityManager) {
    const result: FilteredDealBySeaLineBot[] = [];

    for (const deal of deals) {
      if (deal?.seaLineCompanyWebsite) {
        const companyDomain = helpers.extractDomain(deal?.seaLineCompanyWebsite);

        if (companyDomain) {
          const seaLine = await transaction.findOne(SeaLineDomains, {
            where: { value: companyDomain, bot: { isActive: true } },
            relations: { bot: { botCredentials: true } },
          });

          if (seaLine) {
            result.push({
              trackingNumber: deal.trackingNumber,
              referenceId: deal.referenceId,
              seaLineCompanyWebsite: deal.seaLineCompanyWebsite,
              type: deal.type,
              botCredentialsIds: [seaLine.bot.botCredentials.id],
            });
          } else {
            const task = await this.filterDealByBotPattern(deal);
            result.push(task);
          }
        } else {
          this.loggerService.error(helpers.textPrettify({ deal }), 'Can not extract company domain');

          const task = await this.filterDealByBotPattern(deal);
          result.push(task);
        }
      } else {
        const task = await this.filterDealByBotPattern(deal);
        result.push(task);
      }
    }

    return result;
  }

  async setTaskCompleteIfAllBotsProcessed(id: number) {
    const botTask = await this.botTaskRepository.find({
      where: { updated: false, task: { id } },
      relations: { task: true },
    });

    if (!botTask.length) {
      return this.taskRepository.save({ id, isComplete: true });
    }
  }

  async sendTaskToAllAvailableBots(task: Task, transaction: EntityManager) {
    const botsIds = await transaction.find(Bots, {
      where: { botCredentials: { botTask: { task: { id: task.id } } } },
      select: { id: true },
      relations: { botCredentials: { botTask: { task: true } } },
    });

    const extractIds = botsIds.map((bot) => bot.id);

    const availableBots = await transaction.find(Bots, {
      where: { isActive: true, id: Not(In(extractIds)) },
      relations: { botCredentials: true },
    });

    if (availableBots.length) {
      for (const bot of availableBots) {
        const body: BotTaskRequest = {
          referenceId: task.crmDealId,
          type: task.type.value,
          trackingNumber: task.trackingNumber,
        };

        const botTask = await this.botApiService.sendTask(body, bot.botCredentials.id, transaction);

        if (botTask) {
          const matchBotBySeaLine = availableBots.find((bot) => bot.name === botTask.seaLine);

          if (matchBotBySeaLine) {
            await transaction.save(BotTask, {
              task,
              botCredentials: matchBotBySeaLine.botCredentials,
              botResponseTaskId: botTask.id,
            });
          } else {
            throw new Error(`Can not match bot by sea line, task: ${body}, bot: ${bot}`);
          }
        } else {
          throw new Error(`Empty response for task: ${body}`);
        }
      }
    }
  }

  async setTasksInactiveOnBots(botTask: BotTask[]) {
    const promises = botTask.map((task) =>
      this.botApiService.setTaskInactive(task.botCredentials.id, task.botResponseTaskId),
    );
    await Promise.all(promises);
  }

  async processingUpdatedTask(task: Task, taskHistory: BotTask, botTask: FullBotTaskData, transaction: EntityManager) {
    await this.patternService.savePattern(
      task.trackingNumber,
      taskHistory.botCredentials.bot,
      patternTypeCompliance[task.type.value],
    );

    const body: ReadyTrackingData = {
      id: String(botTask.referenceId),
      ...botTask.trackingData,
    };

    if (!task.isSeaLineDefined) {
      const crmSeaLineLib = await this.crmNodeService.getCrmNodeSeaLine(
        taskHistory.botCredentials.id,
        task.nodeCredentials.id,
        transaction,
      );
      if (crmSeaLineLib) {
        body.sea_line_id = String(crmSeaLineLib.id);
      }
    }

    const nodeTaskLog = await this.taskLogsService.saveCrmNodeRequestTaskLog(transaction, body, task);

    const updatedDeal = await this.crmNodeApiService.sendUpdatedDeal(body, task.nodeCredentials.id, transaction);

    if (updatedDeal?.id) {
      await transaction.save(Task, { id: task.id, isComplete: true });
      await this.taskLogsService.setUpdatedCrmNodeRequestTaskLog(transaction, nodeTaskLog.id);
    } else {
      await transaction.save(Task, { id: task.id, isComplete: false });
      this.loggerService.error(helpers.textPrettify(updatedDeal), 'Update tracking data not success');
    }
  }

  private filterDealsByType(deals: CrmDeal[]) {
    const filteredDeals: FilteredDealByType[] = [];

    for (const deal of deals) {
      if (deal.booking_number) {
        filteredDeals.push({
          referenceId: deal.id,
          seaLineCompanyWebsite: deal?.sea_line?.company_website,
          trackingNumber: deal.booking_number,
          type: TaskTypes.BOOKING,
        });
      }

      if (!deal.booking_number && deal.container_number) {
        filteredDeals.push({
          referenceId: deal.id,
          seaLineCompanyWebsite: deal?.sea_line?.company_website,
          trackingNumber: deal.container_number,
          type: TaskTypes.CONTAINER,
        });
      }
    }

    return filteredDeals;
  }

  private async setCompleteNotActualTasks(transaction: EntityManager, nodeCredentialsId: number) {
    const tasks = await transaction.find(Task, {
      where: { isComplete: false, nodeCredentials: { id: nodeCredentialsId } },
      relations: { botTask: { botCredentials: true }, nodeCredentials: true },
    });

    if (tasks.length) {
      for (const task of tasks) {
        await transaction.save(Task, { id: task.id, isComplete: true });
        await this.setTasksInactiveOnBots(task.botTask);
      }
    }
  }

  async createTasks(transaction: EntityManager, nodeCredentials: NodeCredentials) {
    await this.setCompleteNotActualTasks(transaction, nodeCredentials.id);

    const deals = await this.crmNodeApiService.getDeals(nodeCredentials.id, transaction);
    if (deals?.data?.length) {
      const filteredDealsByType = this.filterDealsByType(deals.data);
      const filterDealsBySeaLineBot = await this.filterDealsBySeaLineBot(filteredDealsByType, transaction);
      for (const deal of filterDealsBySeaLineBot) {
        const type = await this.finOrSaveTaskType(deal.type);

        const task = await transaction.save(Task, {
          crmDealId: deal.referenceId,
          trackingNumber: deal.trackingNumber,
          isSeaLineDefined: !!deal.seaLineCompanyWebsite,
          nodeCredentials,
          type,
        });

        for (const botId of deal.botCredentialsIds) {
          await this.saveBotTask(transaction, deal, botId, task);
        }
      }
    }
  }

  private async saveBotTask(transaction: EntityManager, deal: FilteredDealBySeaLineBot, botId: number, task: Task) {
    const body: BotTaskRequest = {
      referenceId: deal.referenceId,
      type: deal.type,
      trackingNumber: deal.trackingNumber,
    };
    const botTask = await this.botApiService.sendTask(body, botId, transaction);
    if (botTask) {
      const botCredentials = await transaction.findOne(BotCredentials, {
        where: { bot: { name: botTask.seaLine } },
        relations: { bot: true },
      });

      await transaction.save(BotTask, { task, botCredentials, botResponseTaskId: botTask.id });
    } else {
      throw new Error(`Bad response for task: ${body}, error: ${botTask}`);
    }
  }

  @Cron(CronExpression.EVERY_12_HOURS)
  async autoClearingOutdatedTasks() {
    return this.taskRepository
      .createQueryBuilder()
      .delete()
      .where("updated_at < NOW() - INTERVAL '30 day'")
      .andWhere('isComplete = :isComplete', { isComplete: true })
      .execute();
  }
}
