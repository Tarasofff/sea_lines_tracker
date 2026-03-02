import { TaskService } from './service/task.service';
import { TaskController } from './controller/task.controller';
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Task } from 'src/database/entities/app/task/task.entity';
import { LoggerModule } from '../logger/logger.module';
import { TrackingDataModule } from '../tracking-data/tracking.data.module';
import { AuthorizationModule } from '../authorization/authorization.module';
import { FetchModule } from '../fetch/fetch.module';
import { ConfigModule } from '@nestjs/config';
import { TaskType } from 'src/database/entities';

@Module({
  imports: [
    TrackingDataModule,
    LoggerModule,
    FetchModule,
    ConfigModule,
    TypeOrmModule.forFeature([Task, TaskType]),
    AuthorizationModule,
  ],
  controllers: [TaskController],
  providers: [TaskService],
  exports: [TaskService],
})
export class TaskModule {}
