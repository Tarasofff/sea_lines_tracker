import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Cron, CronExpression } from '@nestjs/schedule';
import { InjectRepository } from '@nestjs/typeorm';
import { Headers } from 'node-fetch';
import { FetchService } from 'src/app/fetch/service/fetch/fetch.service';
import { ProxyService } from 'src/app/fetch/service/proxy/proxy.service';
import { UserAgent, UserAgentCounter } from 'src/database/entities';
import helpers from 'src/core/helpers';
import {
  Api,
  AppConfig,
  BaseApiResponse,
  BookingOrContainerResponse,
  BookingContainersResponse,
  TaskTypes,
  TaskTypeValues,
} from 'src/libs/types';
import { Not, Repository } from 'typeorm';
import { errorAttempts, connectionErrorMessages, connectionErrorStatusCodes } from '../../../fetch/constants';

@Injectable()
export class TrackingDataApiService {
  private url: string;
  private attempts = errorAttempts.proxy.attempts;

  constructor(
    @InjectRepository(UserAgent) private readonly userAgentRepository: Repository<UserAgent>,
    @InjectRepository(UserAgentCounter) private readonly userAgentCounterRepository: Repository<UserAgentCounter>,
    private readonly fetchService: FetchService,
    private readonly configService: ConfigService<AppConfig>,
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
    const count = 2;
    return this.userAgentCounterRepository.save({ userAgent, count });
  }

  private decrementUserAgentCounter(id: number, count: number) {
    return this.userAgentCounterRepository.save({ id, count: --count });
  }

  private async getHeaders(agent: string) {
    return {
      host: 'www.shipmentlink.com',
      'sec-ch-ua': '"Not)A;Brand";v="99", "Android WebView";v="127", "Chromium";v="127"',
      'sec-ch-ua-mobile': '?1',
      'sec-ch-ua-platform': '"Android"',
      Connection: 'keep-alive',
      'User-Agent': agent,
      'X-Requested-With': 'XMLHttpRequest',
      accept: '*/*',
      'Sec-Fetch-Site': 'same-origin',
      'Sec-Fetch-Mode': 'cors',
      'Sec-Fetch-Dest': 'empty',
      Referer: 'https://www.shipmentlink.com/index.html',
      'Accept-Encoding': 'gzip, deflate',
      'Accept-Language': 'ru-RU,ru;q=0.9,en-US;q=0.8,en;q=0.7',
      Pragma: 'no-cache',
      'Cache-Control': 'no-cache',
    };
  }

  private extractCookie(headers: Headers) {
    return headers
      ?.get('set-cookie')
      ?.split(';')
      ?.find((cookie) => cookie?.includes('JSESSIONID'));
  }

  private getQuery(trackingNumber: string, taskType: TaskTypeValues) {
    const trackingNumberFields = {
      [TaskTypes.BOOKING]: 'BKNO',
      [TaskTypes.CONTAINER]: 'CNTR',
    };

    const actions = {
      [TaskTypes.BOOKING]: 'CT_QueryByBk',
      [TaskTypes.CONTAINER]: 'CT_QueryByCntr',
    };

    const timestamp = new Date().getTime();

    const query = {
      _dc: String(timestamp),
      action: actions[taskType],
      [trackingNumberFields[taskType]]: trackingNumber,
      format: 'json',
      limit: '25',
    };

    return new URLSearchParams(query).toString();
  }

  async getBookingOrContainer<T>(
    trackingNumber: string,
    taskType: TaskTypeValues,
  ): Promise<BookingOrContainerResponse<T>> {
    const { host, port, login, password, id } = await this.proxyService.getProxy();

    try {
      const query = this.getQuery(trackingNumber, taskType);

      const url = `${this.url}?${query}`;

      const { userAgent, id, count } = await this.getAvailableUserAgent();

      const headers = await this.getHeaders(userAgent.agent);

      const response = await this.fetchService.fetch(
        url,
        { headers, method: 'GET' },
        {
          host,
          port,
          login,
          password,
        },
      );

      await this.decrementUserAgentCounter(id, count);

      const cookie = this.extractCookie(response?.headers);
      const data = await response.json();

      return {
        data,
        cookie,
      };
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

        return this.getBookingOrContainer(trackingNumber, taskType);
      }

      throw error;
    }
  }

  async getContainerDataByBooking(cookie: string): Promise<BaseApiResponse<BookingContainersResponse[]>> {
    const { host, port, login, password, id } = await this.proxyService.getProxy();

    try {
      const timestamp = new Date().getTime();

      const query = {
        _dc: String(timestamp),
        action: 'CT_getBkCntrList',
        format: 'json',
        limit: '25',
      };

      const queryString = new URLSearchParams(query).toString();
      const url = `${this.url}?${queryString}`;

      const { userAgent, id, count } = await this.getAvailableUserAgent();
      const headers = await this.getHeaders(userAgent.agent);

      const response = await this.fetchService.fetch(
        url,
        { headers: { ...headers, cookie }, method: 'GET' },
        {
          host,
          port,
          login,
          password,
        },
      );

      await this.decrementUserAgentCounter(id, count);

      return response.json();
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

        return this.getContainerDataByBooking(cookie);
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
  async autoClearingOutdatedData() {
    await this.userAgentCounterRepository
      .createQueryBuilder()
      .delete()
      .where("updated_at < NOW() - INTERVAL '7 day'")
      .andWhere('count = :count', { count: 0 })
      .execute();
  }
}
