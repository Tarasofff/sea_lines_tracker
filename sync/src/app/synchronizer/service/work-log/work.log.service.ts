import { Injectable } from '@nestjs/common';
import { EntityManager, Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { NodeCredentials, WorkLogs, WorkRun } from 'src/database/entities';

@Injectable()
export class WorkLogService {
  constructor(
    @InjectRepository(WorkLogs)
    private workLogsRepository: Repository<WorkLogs>,
    @InjectRepository(NodeCredentials)
    private synchronizerNodeRepository: Repository<NodeCredentials>,
  ) {}

  private async getNode(uuid: string) {
    return this.synchronizerNodeRepository.findOne({ where: { uuid } });
  }

  async createWork(workRun: WorkRun, uuid: string): Promise<WorkLogs> | null {
    const workers = await this.create(workRun, new Date(), uuid);
    if (workers.isProcessed) return null;
    return workers;
  }

  async getActiveWork(uuid: string): Promise<WorkLogs> {
    const currentDate = new Date().toISOString().split('T')[0];
    return await this.workLogsRepository.findOne({
      where: {
        date: currentDate,
        isProcessed: false,
        nodeCredentials: { uuid },
      },
      relations: { nodeCredentials: true },
    });
  }

  private async create(workRun: WorkRun, date: Date, uuid: string): Promise<WorkLogs> {
    const dateOnly = date.toISOString().split('T')[0];
    const workLog = await this.workLogsRepository.findOne({
      where: { workRun: { id: workRun.id }, date: dateOnly, nodeCredentials: { uuid } },
      relations: { nodeCredentials: true, workRun: true },
    });
    if (!workLog) {
      const nodeCredentials = await this.getNode(uuid);
      return this.workLogsRepository.save({ workRun, date: dateOnly, nodeCredentials });
    }
    return workLog;
  }

  async setProcessed(transaction: EntityManager, id: number): Promise<WorkLogs> {
    return transaction.save(WorkLogs, { id, isProcessed: true });
  }
}
