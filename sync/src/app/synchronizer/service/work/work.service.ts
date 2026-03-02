import { Injectable } from '@nestjs/common';
import { WorkLogService } from '../work-log/work.log.service';
import { WorkRunService } from '../work-run/work.run.service';
import { WorkLogs } from 'src/database/entities';
import { EntityManager } from 'typeorm';

@Injectable()
export class WorkService {
  constructor(
    private readonly workLogService: WorkLogService,
    private readonly workRunsService: WorkRunService,
  ) {}

  async getWork(uuid: string): Promise<WorkLogs> {
    let activeWork = await this.workLogService.getActiveWork(uuid);

    if (!activeWork) {
      const runs = await this.workRunsService.getAll();
      const utcDate = new Date().toUTCString();
      const hour = new Date(utcDate).getUTCHours(); // DB UTC tz
      const activeRun = runs.filter((run) => run.hour === hour);
      if (activeRun.length) activeWork = await this.workLogService.createWork(activeRun.at(0), uuid);
    }
    return activeWork;
  }

  async close(transaction: EntityManager, id: number): Promise<void> {
    await this.workLogService.setProcessed(transaction, id);
  }
}
