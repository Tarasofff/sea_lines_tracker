import { TaskService } from './service/task.service';
import { TaskController } from './controller/task.controller';
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Task } from 'src/database/entities/task/task.entity';
import { TrackingDataModule } from '../tracking-data/tracking.data.module';
import { TaskType, User } from 'src/database/entities';
import { AuthorizationModule } from '../authorization/authorization.module';
import { LoggerModule } from '../logger/logger.module';

@Module({
  imports: [TrackingDataModule, TypeOrmModule.forFeature([Task, User, TaskType]), AuthorizationModule, LoggerModule],
  controllers: [TaskController],
  providers: [TaskService],
  exports: [TaskService],
})
export class TaskModule {}
