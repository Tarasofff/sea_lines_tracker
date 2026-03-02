import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Api, AppConfig } from 'src/libs/types/app.config.type';
import { FetchService } from 'src/app/fetch/service/fetch/fetch.service';
import { ApiResponse, TaskTypeValues, TaskTypes } from 'src/libs/types';
import { UserAgent } from 'src/database/entities';
import { InjectRepository } from '@nestjs/typeorm';
import { Not, Repository } from 'typeorm';
import { UserAgentCounter } from 'src/database/entities/user-agent-counter/user.agent.counter.entity';
import { Cron, CronExpression } from '@nestjs/schedule';
import { ProxyService } from 'src/app/fetch/service/proxy/proxy.service';
import { errorAttempts, connectionErrorMessages, connectionErrorStatusCodes } from '../../../fetch/constants';
import helpers from 'src/core/helpers';

@Injectable()
export class TrackingDataApiService {
  private url: string;
  private attempts = errorAttempts.proxy.attempts;

  constructor(
    @InjectRepository(UserAgent) private readonly userAgentRepository: Repository<UserAgent>,
    @InjectRepository(UserAgentCounter) private readonly userAgentCounterRepository: Repository<UserAgentCounter>,
    private readonly configService: ConfigService<AppConfig>,
    private readonly fetchService: FetchService,
    private readonly proxyService: ProxyService,
  ) {
    this.url = this.configService.get<Api>('api').url;
  }

  private async getRandomUserAgent() {
    return this.userAgentRepository.createQueryBuilder().orderBy('RANDOM()').getOne();
  }

  private async getAvailableUserAgent() {
    const counter = await this.userAgentCounterRepository.findOne({
      where: { count: Not(0) },
      relations: { userAgent: true },
    });
    if (counter) return counter;
    const userAgent = await this.getRandomUserAgent();
    const count = helpers.getRandomNumberByRange(2, 4);
    return this.userAgentCounterRepository.save({ userAgent, count });
  }

  private decrementUserAgentCounter(id: number, count: number) {
    return this.userAgentCounterRepository.save({ id, count: --count });
  }

  private encodeQueryParams(query: any) {
    const jsonString = JSON.stringify(query);
    return encodeURIComponent(jsonString);
  }

  async getTrackingData(trackingNumber: string, type: TaskTypeValues) {
    const { host, port, login, password, id } = await this.proxyService.getProxy();

    try {
      const searchFields = {
        [TaskTypes.BOOKING]: 'blNumber',
        [TaskTypes.CONTAINER]: 'containerNumber',
      };

      const query = {
        [searchFields[type]]: trackingNumber,
      };

      const paramString = this.encodeQueryParams(query);

      const url = `${this.url}/getCTDetails?paramString=${paramString}`;

      const { userAgent, id, count } = await this.getAvailableUserAgent();
      await this.decrementUserAgentCounter(id, count);

      const headers = {
        host: 'moc.oocl.com',
        connection: 'keep-alive',
        pragma: 'no-cache',
        'Cache-Control': 'no-cache',
        'sec-ch-ua': '"Android WebView";v="119", "Chromium";v="119", "Not?A_Brand";v="24"',
        Accept: 'application/json, text/plain, */*',
        'sec-ch-ua-mobile': '?1',
        'User-Agent': userAgent.agent,
        'sec-ch-ua-platform': '"Android"',
        'X-Requested-With': 'com.oocl.oocllite',
        'Sec-Fetch-Site': 'cross-site',
        'Sec-Fetch-Mode': 'cors',
        'Sec-Fetch-Dest': 'empty',
        'Accept-Encoding': 'gzip, deflate, br',
        'Accept-Language': 'ru-RU,ru;q=0.9,en-US;q=0.8,en;q=0.7',
      };

      return this.fetchService.fetch<ApiResponse>(
        url,
        { headers, method: 'GET' },
        {
          host,
          port,
          login,
          password,
        },
      );
    } catch (error) {
      await helpers.sleep(15000);

      const isMatchConnectionErrCode = helpers.isSomeIncludes(error?.code, connectionErrorMessages);
      const isMatchConnectionErrMessage = helpers.isSomeIncludes(error?.message, connectionErrorMessages);

      const statusCode = this.extractStatusCode(error);
      const isMatchConnectionErrStatusCode = helpers.isSomeIncludes(statusCode, connectionErrorStatusCodes);

      if (isMatchConnectionErrCode || isMatchConnectionErrMessage || isMatchConnectionErrStatusCode) {
        if (!this.attempts) {
          this.attempts = errorAttempts.proxy.attempts;
          await this.proxyService.setInactive(id);
          throw error;
        }

        --this.attempts;

        return this.getTrackingData(trackingNumber, type);
      }

      throw error;
    }
  }

  private extractStatusCode(error: any): string {
    return (
      error?.message
        ?.match(/statusCode=\d+/)
        ?.at(0)
        .split('=')
        .at(-1) ||
      (error?.response?.statusCode && String(error.response.statusCode)) ||
      null
    );
  }

  @Cron(CronExpression.EVERY_12_HOURS)
  async autoClearingOutdatedUserAgentCounters() {
    await this.userAgentCounterRepository
      .createQueryBuilder()
      .delete()
      .where("updated_at < NOW() - INTERVAL '30 day'")
      .andWhere('count = :count', { count: 0 })
      .execute();
  }
}
