import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { FetchService } from 'src/app/fetch/service/fetch/fetch.service';
import { ProxyService } from 'src/app/fetch/service/proxy/proxy.service';
import helpers from 'src/core/helpers';
import {
  BasePostData,
  PostBooking,
  PostContainer,
  TraceByBookingResponse,
  TraceByContainerResponse,
} from 'src/libs/types';
import { Api, AppConfig } from 'src/libs/types/config.type';
import convert from 'xml-js';
import { connectionErrorMessages, connectionErrorStatusCodes, errorAttempts } from '../../../fetch/service/constants';

@Injectable()
export class TrackingDataApiService {
  private url: string;
  private proxyAttempts = errorAttempts.proxy.attempts;
  private internalServerAttempts = errorAttempts.internalServer.attempts;

  constructor(
    private readonly configService: ConfigService<AppConfig>,
    private readonly fetchService: FetchService,
    private readonly proxyService: ProxyService,
  ) {
    this.url = this.configService.get<Api>('api').url;
  }

  private getDeviceId() {
    const now = new Date();

    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    const dateStr = `${year}${month}${day}`;

    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');
    const milliseconds = String(now.getMilliseconds()).padStart(3, '0');
    const timeStr = `${hours}${minutes}${seconds}${milliseconds}`;

    const randomDigits = Array.from({ length: 8 }, () => Math.floor(Math.random() * 10)).join('');

    return `${dateStr}${timeStr}${randomDigits}`;
  }

  private getTrackType() {
    return {
      booking: 'urn:traceByBooking',
      container: 'urn:traceByContainer',
    };
  }

  private getHeaders(trackType: string) {
    return {
      'Content-Type': 'text/xml;charset=UTF-8',
      Host: 'svc01.hlag.com',
      Connection: 'Keep-Alive',
      'Accept-Encoding': 'gzip',
      'User-Agent': 'okhttp/4.9.0',
      Pragma: 'no-cache',
      'Cache-Control': 'no-cache',
      SOAPAction: trackType,
    };
  }

  private getBody() {
    const deviceId = this.getDeviceId();

    return {
      soapenv: 'http://schemas.xmlsoap.org/soap/envelope/',
      hls: 'http://esb.hlag.com/services/mobile/MobileService',
      language: 'ru',
      deviceId: `A;ru_RU;${deviceId};`,
      appVersion: '7.11',
      frameworkVersion: 'a1.10.8',
      relNumber: '1',
    };
  }

  async getBooking(bookingNumber: string): Promise<TraceByBookingResponse> {
    const { host, port, login, password, id } = await this.proxyService.getProxy();

    try {
      const bodyPayload = this.getBody();

      const body: BasePostData<PostBooking> = {
        'soapenv:Envelope': {
          _attributes: {
            'xmlns:soapenv': bodyPayload.soapenv,
            'xmlns:hls': bodyPayload.hls,
          },
          'soapenv:Header': {},
          'soapenv:Body': {
            'hls:traceByBookingRequest': {
              'hls:language': {
                _text: bodyPayload.language,
              },
              'hls:deviceId': {
                _text: bodyPayload.deviceId,
              },
              'hls:appVersion': {
                _text: bodyPayload.appVersion,
              },
              'hls:frameworkVersion': {
                _text: bodyPayload.frameworkVersion,
              },
              'hls:iPlannedShipment': {
                'hls:idNumber': {
                  _text: bookingNumber,
                },
              },
            },
          },
        },
      };
      const xml = convert.js2xml(body, { compact: true });

      const trackType = this.getTrackType();
      const headers = this.getHeaders(trackType.booking);

      const response = await this.fetchService.fetch<string>(
        this.url,
        {
          headers,
          body: xml,
          method: 'POST',
        },
        {
          host,
          port,
          login,
          password,
        },
      );

      return JSON.parse(convert.xml2json(response, { compact: true }));
    } catch (error) {
      await helpers.delay(15000);

      const isMatchConnectionErrCode = helpers.isSomeIncludes(error?.code, connectionErrorMessages);
      const isMatchConnectionErrMessage = helpers.isSomeIncludes(error?.message, connectionErrorMessages);

      const statusCode = this.extractStatusCode(error);
      const isMatchConnectionErrStatusCode = helpers.isSomeIncludes(statusCode, connectionErrorStatusCodes);

      if (isMatchConnectionErrCode || isMatchConnectionErrMessage || isMatchConnectionErrStatusCode) {
        if (!this.proxyAttempts) {
          this.proxyAttempts = errorAttempts.proxy.attempts;
          await this.proxyService.setInactive(id);
          throw error;
        }

        --this.proxyAttempts;

        return this.getBooking(bookingNumber);
      }

      if (error?.response?.status === 500) {
        await helpers.delay(60000);

        if (!this.internalServerAttempts) {
          this.internalServerAttempts = errorAttempts.internalServer.attempts;
          throw error;
        }

        --this.internalServerAttempts;

        return this.getBooking(bookingNumber);
      }

      throw error;
    }
  }

  async getContainer(containerNumber: string, bookingNumber?: string): Promise<TraceByContainerResponse> {
    const { host, port, login, password, id } = await this.proxyService.getProxy();

    try {
      const prepareContainerNumber = this.buildContainerNumberToRequest(containerNumber);
      const payloadBody = this.getBody();

      const body: BasePostData<PostContainer> = {
        'soapenv:Envelope': {
          _attributes: {
            'xmlns:soapenv': payloadBody.soapenv,
            'xmlns:hls': payloadBody.hls,
          },
          'soapenv:Header': {},
          'soapenv:Body': {
            'hls:traceByContainerRequest': {
              'hls:language': {
                _text: payloadBody.language,
              },
              'hls:deviceId': {
                _text: payloadBody.deviceId,
              },
              'hls:appVersion': {
                _text: payloadBody.appVersion,
              },
              'hls:frameworkVersion': {
                _text: payloadBody.frameworkVersion,
              },
              'hls:Container': bookingNumber
                ? {
                    'hls:containerNumber': {
                      _text: prepareContainerNumber,
                    },
                    'hls:plannedShipmentIdNumber': {
                      _text: bookingNumber,
                    },
                    'hls:relNumber': {
                      _text: payloadBody.relNumber,
                    },
                  }
                : {
                    'hls:containerNumber': {
                      _text: prepareContainerNumber,
                    },
                  },
            },
          },
        },
      };
      const xml = convert.js2xml(body, { compact: true });

      const trackType = this.getTrackType();
      const headers = this.getHeaders(trackType.container);

      const response = await this.fetchService.fetch<string>(
        this.url,
        {
          headers,
          body: xml,
          method: 'POST',
        },
        {
          host,
          port,
          login,
          password,
        },
      );

      return JSON.parse(convert.xml2json(response, { compact: true }));
    } catch (error) {
      await helpers.delay(15000);

      const isMatchConnectionErrCode = helpers.isSomeIncludes(error?.code, connectionErrorMessages);
      const isMatchConnectionErrMessage = helpers.isSomeIncludes(error?.message, connectionErrorMessages);

      const statusCode = this.extractStatusCode(error);
      const isMatchConnectionErrStatusCode = helpers.isSomeIncludes(statusCode, connectionErrorStatusCodes);

      if (isMatchConnectionErrCode || isMatchConnectionErrMessage || isMatchConnectionErrStatusCode) {
        if (!this.proxyAttempts) {
          this.proxyAttempts = errorAttempts.proxy.attempts;
          await this.proxyService.setInactive(id);
          throw error;
        }

        --this.proxyAttempts;

        return this.getContainer(containerNumber, bookingNumber);
      }

      if (error?.response?.status === 500) {
        await helpers.delay(60000);

        if (!this.internalServerAttempts) {
          this.internalServerAttempts = errorAttempts.internalServer.attempts;
          throw error;
        }

        --this.internalServerAttempts;

        return this.getContainer(containerNumber, bookingNumber);
      }

      throw error;
    }
  }

  private buildContainerNumberToRequest(containerNumber: string) {
    const regex = /[a-z|A-Z]/;
    const trimCntNo = helpers.trimString(containerNumber);

    const lastLetterIndex =
      trimCntNo.lastIndexOf(
        trimCntNo
          .split('')
          .reverse()
          .find((str) => regex.test(str)),
      ) + 1;

    return trimCntNo.slice(0, lastLetterIndex) + '  ' + trimCntNo.slice(lastLetterIndex);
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
