import { Module } from '@nestjs/common';
import { SynchronizerService } from './service/synchronizer/synchronizer.service';
import { CrmModule } from '../crm/crm.module';
import { ControlServiceCredentials, NodeCredentials, Task, WorkLogs, WorkRun } from 'src/database/entities';
import { TypeOrmModule } from '@nestjs/typeorm';
import { LoggerModule } from '../logger/logger.module';
import { BotsModule } from '../bots/bots.module';
import { TaskModule } from '../task/task.module';
import { WorkService } from './service/work/work.service';
import { WorkLogService } from './service/work-log/work.log.service';
import { WorkRunService } from './service/work-run/work.run.service';

@Module({
  imports: [
    TypeOrmModule.forFeature([WorkRun, WorkLogs, NodeCredentials, Task, ControlServiceCredentials]),
    TaskModule,
    BotsModule,
    CrmModule,
    LoggerModule,
  ],
  providers: [SynchronizerService, WorkService, WorkLogService, WorkRunService],
  exports: [SynchronizerService],
})
export class SynchronizerModule {}
