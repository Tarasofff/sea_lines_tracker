import { TaskService } from './service/task.service';
import { TaskController } from './controller/task.controller';
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Task } from 'src/database/entities/task/task.entity';
import { ParserModule } from '../parser/parser.module';
import { TaskType } from 'src/database/entities/task-type/task.type.entity';
import { LoggerModule } from '../logger/logger.module';

@Module({
  imports: [ParserModule, TypeOrmModule.forFeature([Task, TaskType]), LoggerModule],
  controllers: [TaskController],
  providers: [TaskService],
})
export class TaskModule {}
