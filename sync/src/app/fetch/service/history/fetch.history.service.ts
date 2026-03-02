import { Injectable } from '@nestjs/common';
import { Cron, CronExpression } from '@nestjs/schedule';
import { InjectRepository } from '@nestjs/typeorm';
import { FetchRequestLogs } from 'src/database/entities';
import helpers from 'src/core/helpers';
import { Repository } from 'typeorm';
import { NodeFetchError } from '../../../../core/errors/node.fetch.error';

@Injectable()
export class FetchHistoryService {
  constructor(
    @InjectRepository(FetchRequestLogs) private readonly fetchRequestLogsRepository: Repository<FetchRequestLogs>,
  ) {}

  private transformBody(body: any) {
    if (typeof body === 'string' && body.length > 2000) {
      body = 'request body too long';
    }

    if (body instanceof URLSearchParams || body instanceof FormData) {
      body = Object.fromEntries(body.entries());
    }

    if (helpers.isJSONStringAnObject(body)) {
      body = JSON.parse(body);
    }

    if (typeof body === 'object') {
      const keywordInKey = 'password';
      const replaceValue = 'string';
      body = helpers.replaceObjectValuesByKeywordInKey(body, keywordInKey, replaceValue);
    }

    return body;
  }

  async setRequestSuccess(id: number) {
    return this.fetchRequestLogsRepository.save({ id, isSuccess: true });
  }

  async saveHistory(url: string, headers?: any, body?: any) {
    const transformBody = this.transformBody(body);
    return this.fetchRequestLogsRepository.save({ url, headers, body: transformBody });
  }

  async saveError(error: any, id: number) {
    if (error instanceof NodeFetchError) error = error.toJSON();
    return this.fetchRequestLogsRepository.save({ id, fetchError: { error } });
  }

  @Cron(CronExpression.EVERY_12_HOURS)
  async autoClearingOutdatedTasks() {
    return this.fetchRequestLogsRepository
      .createQueryBuilder()
      .delete()
      .where("updated_at < NOW() - INTERVAL '5 day'")
      .execute();
  }
}
