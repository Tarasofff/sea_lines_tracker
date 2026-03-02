import { Body, Controller, Get, Param, Post, UseGuards } from '@nestjs/common';
import { TaskService } from '../service/task.service';
import { SynchronizerTask } from 'src/libs/types';
import { BaseController } from 'src/core/http/base.controller';
import { GetTaskGuard } from '../guards/get-task/get.task.guard';

@Controller('task')
export class TaskController extends BaseController {
  constructor(private readonly taskService: TaskService) {
    super();
  }

  @Post()
  async saveTask(@Body() body: SynchronizerTask) {
    return this.handleRequest(this.taskService.saveTask(body));
  }

  @Get(':id')
  @UseGuards(GetTaskGuard)
  async getTask(@Param('id') id: string) {
    return this.handleRequest(this.taskService.getTask(parseInt(id)));
  }

  @Get('set-inactive/:id')
  @UseGuards(GetTaskGuard)
  async setInactive(@Param('id') id: string) {
    return this.handleRequest(this.taskService.setInactive(parseInt(id)));
  }
}
