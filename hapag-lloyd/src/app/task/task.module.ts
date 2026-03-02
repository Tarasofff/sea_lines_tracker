import { TaskService } from './service/task.service';
import { TaskController } from './controller/task.controller';
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Task } from 'src/database/entities/task/task.entity';
import { TrackingDataModule } from '../tracking-data/tracking.data.module';
import { TaskType } from 'src/database/entities';
import { LoggerModule } from '../logger/logger.module';

@Module({
  imports: [TrackingDataModule, LoggerModule, TypeOrmModule.forFeature([Task, TaskType])],
  controllers: [TaskController],
  providers: [TaskService],
  exports: [TaskService],
})
export class TaskModule {}
