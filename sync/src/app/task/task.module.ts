import { Module } from '@nestjs/common';
import { TaskLogsService } from './service/task-logs/task.logs.service';
import { TaskService } from './service/task/task.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Task, Bots, BotTask, TaskType } from 'src/database/entities';
import { LoggerModule } from '../logger/logger.module';
import { CrmModule } from '../crm/crm.module';
import { BotsModule } from '../bots/bots.module';

@Module({
  imports: [TypeOrmModule.forFeature([Task, Bots, BotTask, TaskType]), LoggerModule, CrmModule, BotsModule],
  providers: [TaskService, TaskLogsService],
  exports: [TaskService, TaskLogsService],
})
export class TaskModule {}
