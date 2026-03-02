import { Injectable, CanActivate, ExecutionContext, HttpException, HttpStatus } from '@nestjs/common';
import { TaskService } from '../../service/task.service';

@Injectable()
export class GetTaskGuard implements CanActivate {
  constructor(private readonly taskService: TaskService) {}
  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest();

    const where = { id: parseInt(request.params.id) };

    const task = await this.taskService.findOne(where);

    if (!task) throw new HttpException({ message: `Not found id: ${request.params.id}` }, HttpStatus.NOT_FOUND);

    return true;
  }
}
