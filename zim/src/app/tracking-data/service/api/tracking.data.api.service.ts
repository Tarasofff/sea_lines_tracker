import { Injectable } from '@nestjs/common';
import { AkamaiSensorData, ApiConfig, ApiResponseTrackingData, AppConfig } from 'src/libs/types';
import { ConfigService } from '@nestjs/config';
import { SensorDataService } from 'src/app/sensor-data/service/sensor/sensor.data.service';
import helpers from 'src/core/helpers';
import { FetchService } from 'src/app/fetch/service/fetch/fetch.service';
import { ProxyService } from 'src/app/fetch/service/proxy/proxy.service';
import { connectionErrorMessages, connectionErrorStatusCodes, errorAttempts } from '../../../fetch/constants';

@Injectable()
export class TrackingDataApiService {
  private trackingDataUrl: string;
  private proxyAttempts = errorAttempts.proxy.attempts;
  private deviceRejectAttempts = errorAttempts.deviceReject.attempts;

  constructor(
    private readonly fetchService: FetchService,
    private readonly configService: ConfigService<AppConfig>,
    private readonly sensorDataService: SensorDataService,
    private readonly proxyService: ProxyService,
  ) {
    this.trackingDataUrl = this.configService.get<ApiConfig>('apiConfig').url.trackingData;
  }

  async getTrackingDataV1(trackingNumber: string): Promise<ApiResponseTrackingData> {
    const { host, port, login, password, id } = await this.proxyService.getProxy();
    const device = await this.sensorDataService.getDevice();

    try {
      const deviceMetadata = await this.sensorDataService.getDeviceMetadata(device.id);
      const sensorData = this.sensorDataService.generateSensorData(
        deviceMetadata.deviceMetadata,
        deviceMetadata.androidId,
      );
      const encryptSensorData = await this.sensorDataService.encryptSensorData(sensorData);

      await this.sensorDataService.setDeviceUsageLimit(device.id, --device.usageLimit);

      const headers = {
        'Accept-Charset': 'UTF-8',
        'User-Agent': `ZIM Shipping/2.3.1 (Android ${deviceMetadata.deviceMetadata.BUILD.VERSION.RELEASE}; ${deviceMetadata.deviceMetadata.BUILD.MODEL})`,
        Uuid: deviceMetadata.androidId,
        'X-Acf-Sensor-Data': encryptSensorData,
        Host: 'zmap.zim.com',
        'Accept-Encoding': 'gzip',
        Pragma: 'no-cache',
        'Cache-Control': 'no-cache',
        Connection: 'Keep-Alive',
        // Cookie: deviceMetadata.cookie,
      };

      return await this.fetchService.fetch(
        `${this.trackingDataUrl}?reference=${trackingNumber}`,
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
    } catch (error) {
      if (error?.response?.status === 400 && error?.body?.toLowerCase()?.includes('reference not found')) {
        return;
      }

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

        return this.getTrackingData(trackingNumber);
      }

      if (error?.response?.status === 403) {
        if (!this.deviceRejectAttempts) {
          this.deviceRejectAttempts = errorAttempts.deviceReject.attempts;
          throw error;
        }

        await this.sensorDataService.setDeviceUsageLimit(device.id, 0);

        --this.deviceRejectAttempts;

        return this.getTrackingData(trackingNumber);
      }

      throw error;
    }
  }

  async getTrackingData(trackingNumber: string): Promise<ApiResponseTrackingData> {
    const { host, port, login, password, id } = await this.proxyService.getProxy();

    try {
      const sensorData = await this.fetchService.fetch<AkamaiSensorData>(
        'http://akamai-sensor-bypass:1111/akamai/bmp',
        {
          method: 'POST',
          body: JSON.stringify({
            app: 'com.zim',
            lang: 'en',
            version: '3.3.1',
            challenge: false,
            powUrl: 'https://zmap.zim.com',
          }),
        },
      );

      const headers = {
        'Accept-Charset': 'UTF-8',
        'User-Agent': `ZIM Shipping/2.3.1 (Android ${sensorData.androidVersion}; ${sensorData.model})`,
        Uuid: sensorData.androidId,
        'X-Acf-Sensor-Data': sensorData.sensor,
        Host: 'zmap.zim.com',
        'Accept-Encoding': 'gzip',
        Pragma: 'no-cache',
        'Cache-Control': 'no-cache',
        Connection: 'Keep-Alive',
      };

      return await this.fetchService.fetch(
        `${this.trackingDataUrl}?reference=${trackingNumber}`,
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
    } catch (error) {
      if (error?.response?.status === 400 && error?.body?.toLowerCase()?.includes('reference not found')) {
        return;
      }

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

        return this.getTrackingData(trackingNumber);
      }

      if (error?.response?.status === 403) {
        if (!this.deviceRejectAttempts) {
          await helpers.delay(40000);
          this.deviceRejectAttempts = errorAttempts.deviceReject.attempts;
          throw error;
        }

        --this.deviceRejectAttempts;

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
