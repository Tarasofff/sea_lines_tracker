import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Api, ApiResponseEvent, AppConfig } from 'src/libs/types';
import crypto from 'crypto';
import { FetchService } from 'src/app/fetch/service/fetch/fetch.service';
import { InjectRepository } from '@nestjs/typeorm';
import { UserAgent } from 'src/database/entities';
import { Repository } from 'typeorm';
import { ProxyService } from 'src/app/fetch/service/proxy/proxy.service';
import helpers from 'src/core/helpers';
import { errorAttempts, connectionErrorMessages, connectionErrorStatusCodes } from 'src/app/fetch/constants';

@Injectable()
export class TrackingDataApiService {
  private url: string;
  private key: string;
  private attempts = errorAttempts.proxy.attempts;

  constructor(
    @InjectRepository(UserAgent) private readonly userAgentRepository: Repository<UserAgent>,
    private readonly configService: ConfigService<AppConfig>,
    private readonly fetchService: FetchService,
    private readonly proxyService: ProxyService,
  ) {
    this.url = this.configService.get<Api>('api').url;
    this.key = this.configService.get<Api>('api').secretKey;
  }

  private async getRandomUserAgent() {
    return this.userAgentRepository.createQueryBuilder().orderBy('RANDOM()').getOne();
  }

  private getSignature(host: string, date: string, requestLine: string) {
    const stringToSign = `host: ${host}\ndate: ${date}\nrequest-line: ${requestLine}`;
    const hmac = crypto.createHmac('sha256', this.key);
    hmac.update(stringToSign);
    return hmac.digest('base64');
  }

  async getTrackingData(trackingNumber: string): Promise<ApiResponseEvent[]> {
    const date = new Date().toUTCString();
    const uuid = crypto.randomUUID();
    const { agent } = await this.getRandomUserAgent();

    const headers = {
      'Accept-Charset': 'UTF-8',
      date,
      shippingCompany: '0001',
      'X-CMA-BUILD': '202012151120',
      'X-CMA-Version': '8.1.0',
      'X-Correlation-ID': uuid,
      host: 'apis.cma-cgm.net',
      'request-line': `GET /operation/trackandtrace/v1/events/${trackingNumber} HTTP/1.1`,
      'X-CMA-DID': '91f7ace7-0559-5642-b350-cedc53ce660e',
      'Content-Type': 'application/json',
      'User-Agent': agent,
      Connection: 'Keep-Alive',
      'Accept-Encoding': 'gzip',
      Pragma: 'no-cache',
      'Cache-Control': 'no-cache',
    };

    const signature = this.getSignature(headers.host, headers.date, headers['request-line']);

    const authorization = `hmac username="cma-cgm-mobile", algorithm="hmac-sha256", headers="host date request-line", signature="${signature}"`;

    const { host, port, login, password, id } = await this.proxyService.getProxy();

    try {
      return await this.fetchService.fetch<ApiResponseEvent[]>(
        this.url + trackingNumber,
        {
          headers: { ...headers, Authorization: authorization },
          method: 'GET',
        },
        {
          host,
          port,
          login,
          password,
        },
      );
    } catch (error) {
      if (error?.response?.status === 404) {
        return;
      }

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

        return this.getTrackingData(trackingNumber);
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
}
