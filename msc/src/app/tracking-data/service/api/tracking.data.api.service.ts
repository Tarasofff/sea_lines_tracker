import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Api, AppConfig } from 'src/libs/types/config.type';
import { TrackingDataResponse } from 'src/libs/types/tracking.data.type';
import { getRandom } from 'random-useragent';
import helpers from 'src/core/helpers';
import { FetchService } from 'src/app/fetch/service/fetch/fetch.service';
import { ProxyService } from 'src/app/fetch/service/proxy/proxy.service';
import { connectionErrorMessages, connectionErrorStatusCodes, errorAttempts } from '../../../fetch/constants';
import { NodeFetchError } from 'src/app/fetch/errors/node.fetch.error';

@Injectable()
export class TrackingDataApiService {
  private url: string;
  private attempts = errorAttempts.proxy.attempts;

  constructor(
    private readonly configService: ConfigService<AppConfig>,
    private readonly fetchService: FetchService,
    private readonly proxyService: ProxyService,
  ) {
    this.url = this.configService.get<Api>('api').url;
  }

  async getTrackingData(trackingNumber: string, trackingMode: string): Promise<TrackingDataResponse> {
    const { host, port, login, password, id } = await this.proxyService.getProxy();

    try {
      // const userAgent = getRandom();

      const body = { trackingNumber: trackingNumber, trackingMode };

      const headers = {
        'Content-Type': 'application/json',
        Accept: 'application/json, text/plain, */*',
        'Accept-Encoding': 'gzip, deflate, br',
        'Accept-Language': 'ru-UA,ru;q=0.9,uk-UA;q=0.8,uk;q=0.7,ru-RU;q=0.6,en-US;q=0.5,en;q=0.4',
        'Sec-Ch-Ua': '"Chromium";v="128", "Not;A=Brand";v="24", "Google Chrome";v="128"',
        'Sec-Ch-Ua-Mobile': '?0',
        'Sec-Ch-Ua-Platform': '"Windows"',
        'Sec-Fetch-Dest': 'empty',
        'Sec-Fetch-Mode': 'cors',
        'Sec-Fetch-Site': 'same-origin',
        Referer: `https://www.msc.com/en/track-a-shipment?params=${btoa(new URLSearchParams(body).toString())}`,
        Origin: 'https://www.msc.com',
        'User-Agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/127.0.0.0 Safari/537.36',
        'X-Requested-With': 'XMLHttpRequest',
      };

      return this.fetchService.fetch<TrackingDataResponse>(
        this.url,
        {
          headers,
          method: 'POST',
          body: JSON.stringify(body),
        },
        {
          host,
          port,
          login,
          password,
        },
      );
    } catch (error) {
      await helpers.sleep(10000);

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

        return this.getTrackingData(trackingNumber, trackingMode);
      }

      if (error instanceof NodeFetchError && error.response.status === 403) {
        await helpers.sleep(50000);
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
