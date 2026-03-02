import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Api, AppConfig } from 'src/libs/types/app.config.type';
import { getRandom } from 'random-useragent';
import { FetchService } from 'src/app/fetch/service/fetch/fetch.service';
import { CargoTrackingApiResponse, CargoTrackingDetailsApiResponse } from 'src/libs/types';
import { ProxyService } from 'src/app/fetch/service/proxy/proxy.service';
import { errorAttempts, connectionErrorMessages, connectionErrorStatusCodes } from '../../../fetch/constants';
import helpers from 'src/core/helpers';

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

  async getCargoTracking(trackingNumber: string): Promise<CargoTrackingApiResponse> {
    const { host, port, login, password, id } = await this.proxyService.getProxy();

    try {
      const timestamp = new Date().getTime();
      const url =
        this.url +
        `?_search=false&nd=${timestamp}&rows=10000&page=1&sidx=&sord=asc&f_cmd=121&search_type=A&search_name=${trackingNumber}&cust_cd=`;

      // const userAgent = getRandom();

      const headers = {
        'User-Agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/127.0.0.0 Safari/537.36',
        'X-Requested-With': 'XMLHttpRequest',
        Referer: `${this.url}?redir=Y&ctrack-field=${trackingNumber}&sessLocale=en&trakNoParam=${trackingNumber}`,
        Priority: 'u=1, i',
        'Accept-Encoding': 'gzip, deflate, br, zstd',
        'Accept-Language': 'ru-UA,ru;q=0.9,uk-UA;q=0.8,uk;q=0.7,ru-RU;q=0.6,en-US;q=0.5,en;q=0.4',
        Accept: 'application/json, text/javascript, */*; q=0.01',
        'Sec-Fetch-Mode': 'cors',
        'Sec-Fetch-Site': 'same-origin',
        'Sec-Fetch-Dest': 'empty',
        'Sec-Ch-Ua-Mobile': '?0',
      };

      return this.fetchService.fetch<CargoTrackingApiResponse>(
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

        return this.getCargoTracking(trackingNumber);
      }

      throw error;
    }
  }

  async getCargoTrackingDetails(
    containerNumber: string,
    bookingNumber: string,
    copNumber: string,
  ): Promise<CargoTrackingDetailsApiResponse> {
    const body = {
      f_cmd: '125',
      cntr_no: containerNumber || '',
      bkg_no: bookingNumber || '',
      cop_no: copNumber || '',
    };
    const { host, port, login, password, id } = await this.proxyService.getProxy();

    try {
      // const userAgent = getRandom();

      const headers = {
        'User-Agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/127.0.0.0 Safari/537.36',
        'X-Requested-With': 'XMLHttpRequest',
        Referer: this.url,
        Priority: 'u=1, i',
        'Accept-Encoding': 'gzip, deflate, br, zstd',
        'Accept-Language': 'ru-UA,ru;q=0.9,uk-UA;q=0.8,uk;q=0.7,ru-RU;q=0.6,en-US;q=0.5,en;q=0.4',
        Accept: 'application/json, text/javascript, */*; q=0.01',
        Origin: 'https://ecomm.one-line.com',
        'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8',
        'Sec-Fetch-Mode': 'cors',
        'Sec-Fetch-Site': 'same-origin',
        'Sec-Fetch-Dest': 'empty',
        'Sec-Ch-Ua-Mobile': '?0',
      };

      return this.fetchService.fetch<CargoTrackingDetailsApiResponse>(
        this.url,
        {
          method: 'POST',
          body: new URLSearchParams(body),
          headers,
        },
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

        return this.getCargoTrackingDetails(containerNumber, bookingNumber, copNumber);
      }

      throw error;
    }
  }
}
