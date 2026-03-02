import { Injectable } from '@nestjs/common';
import { Cron, CronExpression } from '@nestjs/schedule';
import { InjectRepository } from '@nestjs/typeorm';
import { FetchHistory } from 'src/database/entities';
import helpers from 'src/core/helpers';
import { LessThan, Repository } from 'typeorm';
import { NodeFetchError } from '../../errors/node.fetch.error';

@Injectable()
export class FetchHistoryService {
  constructor(@InjectRepository(FetchHistory) private readonly fetchHistoryRepository: Repository<FetchHistory>) {}

  private transformBody(body: any) {
    if (body instanceof URLSearchParams || body instanceof FormData) {
      body = Object.fromEntries(body.entries());
    }

    if (helpers.isJSONStringAnObject(body)) {
      body = JSON.parse(body);
    }

    return body;
  }

  async saveHistory(url: string, headers?: any, body?: any) {
    const transformBody = this.transformBody(body);
    return this.fetchHistoryRepository.save({ url, headers, body: transformBody });
  }

  async saveError(error: any, id: number) {
    if (error instanceof NodeFetchError) error = error.toJSON();
    return this.fetchHistoryRepository.save({ id, fetchError: { error }, isSuccess: false });
  }

  @Cron(CronExpression.EVERY_12_HOURS)
  async autoClearingHistory() {
    const days = 5;
    const date = new Date();
    date.setDate(date.getDate() - days);

    const historyToDelete = await this.fetchHistoryRepository.find({
      where: { createdAt: LessThan(date) },
      relations: { fetchError: true },
      order: { id: 'ASC' },
      relationLoadStrategy: 'query',
      take: 500000,
    });

    if (historyToDelete?.length) {
      return this.fetchHistoryRepository.remove(historyToDelete, { chunk: 10000 });
    }
  }
}
