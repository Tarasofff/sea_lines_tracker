import { Injectable } from '@nestjs/common';
import { getRandom } from 'random-useragent';
import { FetchService } from 'src/app/fetch/service/fetch/fetch.service';
import { ProxyService } from 'src/app/fetch/service/proxy/proxy.service';
import helpers from 'src/core/helpers';
import { connectionErrorMessages, connectionErrorStatusCodes, errorAttempts } from '../../../fetch/constants';

interface BaseApiResponse<T> {
  data: {
    content: T;
  };
}

@Injectable()
export class TrackingDataApiService {
  private attempts = errorAttempts.proxy.attempts;

  constructor(
    private readonly fetchService: FetchService,
    private readonly proxyService: ProxyService,
  ) {}

  async getTrackingData<T>(trackingNumber: string, url: string): Promise<T> {
    const timestamp = new Date().getTime();
    // const userAgent = getRandom();

    const headers = {
      Accept: '*/*',
      'Accept-Encoding': 'gzip, deflate, br',
      'Accept-Language': 'ru-UA,ru;q=0.9,uk-UA;q=0.8,uk;q=0.7,ru-RU;q=0.6,en-US;q=0.5,en;q=0.4',
      'Sec-Ch-Ua': 'Not)A;Brand";v="99", "Google Chrome";v="127", "Chromium";v="127',
      Connection: 'keep-alive',
      Host: 'elines.coscoshipping.com',
      Language: 'en_US',
      Referer: 'https://elines.coscoshipping.com/ebusiness/cargoTracking',
      'Sec-Ch-Ua-Mobile': '?0',
      'Sec-Ch-Ua-Platform': 'Windows',
      'Sec-Fetch-Dest': 'empty',
      'Sec-Fetch-Mode': 'cors',
      'Sec-Fetch-Site': 'same-origin',
      Sys: 'eb',
      'User-Agent':
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/127.0.0.0 Safari/537.36',
      'X-Client-Timestamp': String(timestamp),
    };

    const { host, port, login, password, id } = await this.proxyService.getProxy();

    try {
      const response = await this.fetchService.fetch<BaseApiResponse<T>>(
        `${url}/${trackingNumber}?timestamp=${timestamp}`,
        {
          headers,
          method: 'GET',
        },
        {
          host,
          port,
          login,
          password,
        },
      );

      return response?.data?.content;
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

        return this.getTrackingData(trackingNumber, url);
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
