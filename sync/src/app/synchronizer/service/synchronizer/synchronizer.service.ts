import { Injectable } from '@nestjs/common';
import helpers from 'src/core/helpers';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { BotTask, ControlServiceCredentials, NodeCredentials, Task } from 'src/database/entities';
import { AppConfig, CrmControlService } from '@types';
import { ControlServiceApiService } from 'src/app/crm/service/control-service-api/control.service.api.service';
import { ConfigService } from '@nestjs/config';
import { TaskService } from '../../../task/service/task/task.service';
import { WorkService } from '../work/work.service';
import { ConsoleLoggerService } from 'src/app/logger/service/console-logger/console.logger.service';
import { CrmNodeService } from 'src/app/crm/service/crm-node/crm.node.service';
import { TaskLogsService } from '../../../task/service/task-logs/task.logs.service';
import { BotApiService } from 'src/app/bots/service/bot-api/bot.api.service';

@Injectable()
export class SynchronizerService {
  private address: string;

  constructor(
    private readonly loggerService: ConsoleLoggerService,
    private readonly workService: WorkService,
    @InjectRepository(NodeCredentials) private readonly nodeCredentialsRepository: Repository<NodeCredentials>,
    @InjectRepository(Task) private readonly taskRepository: Repository<Task>,
    @InjectRepository(ControlServiceCredentials)
    private readonly controlServiceCredentialsRepository: Repository<ControlServiceCredentials>,
    private readonly botApiService: BotApiService,
    private readonly taskService: TaskService,
    private readonly controlServiceApiService: ControlServiceApiService,
    private readonly configService: ConfigService<AppConfig>,
    private readonly crmNodeService: CrmNodeService,
    private readonly taskLogsService: TaskLogsService,
  ) {
    this.address = this.configService.get<CrmControlService>('crmControlService').address;
  }

  async onAppBootstrapCreatingTasks() {
    for (;;) {
      try {
        const nodes = await this.nodeCredentialsRepository.find({
          where: { isActive: true },
        });

        if (nodes?.length) {
          for (const node of nodes) {
            const worker = await this.workService.getWork(node.uuid);

            if (worker) {
              await this.nodeCredentialsRepository.manager.transaction(async (transaction) => {
                await this.taskService.createTasks(transaction, node);
                await this.workService.close(transaction, worker.id);
              });
            }
          }
        }
      } catch (error) {
        this.loggerService.error(error, `Creating tasks error`);
      }

      await helpers.delay(180000);
    }
  }

  async onAppBootstrapProcessingTasks() {
    for (;;) {
      const task = await this.taskService.findOneRandomTask();

      try {
        if (task) {
          for (const subtask of task.botTask) {
            await this.taskRepository.manager.transaction(async (transaction) => {
              const botTask = await this.botApiService.getTask(subtask.botResponseTaskId, subtask.botCredentials.id);
              const notActualTasks = task.botTask.filter((botTask) => botTask.id !== subtask.id);

              if (botTask.updated) {
                if (!subtask.updated) {
                  await this.taskLogsService.saveBotTaskResponseLog(transaction, botTask, subtask);
                }

                if (!botTask?.trackingData && task.isSeaLineDefined) {
                  await transaction.save(Task, { id: task.id, isComplete: true });
                  await this.taskService.setTasksInactiveOnBots(notActualTasks);
                }

                if (botTask?.trackingData) {
                  await this.taskService.processingUpdatedTask(task, subtask, botTask, transaction);
                  await this.taskService.setTasksInactiveOnBots(notActualTasks);
                } else if (!task.isSeaLineDefined) {
                  await this.taskService.sendTaskToAllAvailableBots(task, transaction);
                }

                await transaction.save(BotTask, { id: subtask.id, updated: true });
              }
            });
          }

          await this.taskService.setTaskCompleteIfAllBotsProcessed(task.id);
        } else {
          await helpers.delay(180000);
        }
      } catch (error) {
        this.loggerService.error(error, `Processing task error`);
      }

      await helpers.delay(1000);
    }
  }

  async onAppBootstrapSyncNodes() {
    for (;;) {
      try {
        const controlServiceCredentials = await this.controlServiceCredentialsRepository.findOne({
          where: { address: this.address },
        });

        if (controlServiceCredentials) {
          const nodes = await this.controlServiceApiService.getNodes(controlServiceCredentials.id);

          const extractNodes = nodes?.data?.at(0)?.synchronizer_node;

          if (Array.isArray(extractNodes) && extractNodes?.length) {
            for (const node of extractNodes) {
              await this.nodeCredentialsRepository.manager.transaction(async (transaction) => {
                const user = node.users.at(0);

                const existNode = await transaction.findOne(NodeCredentials, { where: { uuid: node.uuid } });

                if (!existNode) {
                  const newNode = await this.crmNodeService.saveNode(
                    transaction,
                    user,
                    node,
                    controlServiceCredentials,
                  );

                  await this.taskService.createTasks(transaction, newNode);
                } else if (!existNode.isActive) {
                  await this.crmNodeService.setActive(existNode, transaction);
                  await this.taskService.createTasks(transaction, existNode);
                }
              });
            }

            const uuids = extractNodes.map((node) => node.uuid);
            await this.crmNodeService.actualizeNodes(uuids);
          }
        }
      } catch (error) {
        this.loggerService.error(error, `Create crm nodes error`);
      }

      await helpers.delay(240000);
    }
  }
}
