import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { InjectRepository } from '@nestjs/typeorm';
import { ConsoleLoggerService } from 'src/app/logger/service/console-logger/console.logger.service';
import { Cookie, DeviceFingerPrint } from 'src/database/entities';
import { AkamaiEncryptSensor } from '@akamai/akamai-encrypt-sensor/akamai-encrypt-sensor';
import { GenerateSensorData } from '@akamai/akamai-sensor-builder/akamai-sensor-builder';
import helpers from 'src/core/helpers';
import {
  DeviceMetadataWithAndroidId,
  DeviceBuildData,
  DeviceSensorStatusData,
  AppConfig,
  DeviceMetadata,
  ApiCookies,
  ApiConfig,
  DefaultLimits,
  SensorOptions,
  DeviceVersionData,
} from 'src/libs/types';
import { Repository } from 'typeorm';
import { CookieService } from '../cookie/cookie.service';

@Injectable()
export class SensorDataService {
  private akamaiPublicKey: string;
  private usageLimit: DefaultLimits;

  constructor(
    @InjectRepository(DeviceFingerPrint) private readonly deviceRepository: Repository<DeviceFingerPrint>,
    private readonly loggerService: ConsoleLoggerService,
    private readonly cookieService: CookieService,
    private readonly configService: ConfigService<AppConfig>,
  ) {
    this.akamaiPublicKey = this.configService.get<ApiConfig>('apiConfig').akamai.publicKey;
    this.usageLimit = this.configService.get<SensorOptions>('sensorOptions').device.usageLimit;
  }

  generateSensorData(device: DeviceMetadata, deviceId: string): string {
    return GenerateSensorData(device, deviceId);
  }

  async encryptSensorData(sensorData: string) {
    const initialCount = 10;
    let attempts = initialCount;

    for (;;) {
      try {
        --attempts;
        const builder = new AkamaiEncryptSensor(this.akamaiPublicKey);
        return builder.encryptSensor(sensorData);
      } catch (error) {
        if (!attempts) {
          this.loggerService.error(error, null, `Encrypt sensor data error`);
        }
        attempts = initialCount;
      }

      await helpers.delay(3000);
    }
  }

  async getDeviceMetadata(id: number): Promise<DeviceMetadataWithAndroidId> {
    const device = await this.deviceRepository.findOne({
      where: { id },
      relations: { build: { version: true }, screen: true, sensorStatus: true, sensor: true, perfBench: true },
    });

    // const cookie = await this.cookieService.getCookies(id);

    const buildCookie = ''; // helpers.cookieBuilder<ApiCookies>(
    //   helpers.omit(cookie, ['id', 'updatedAt', 'createdAt', 'device']),
    // );

    const screen = helpers.omit(device.screen, ['id', 'updatedAt', 'createdAt']);

    const perfBench = device.perfBench.map((bench) => bench.value);

    const sensor = device.sensor.map((sensor) => helpers.omit(sensor, ['id', 'updatedAt', 'createdAt']));

    const version: DeviceVersionData = {
      RELEASE: device.build.version.release,
      CODENAME: device.build.version.codename,
      INCREMENTAL: device.build.version.incremental,
      SDK_INT: device.build.version.sdkInt,
    };

    const deviceBuildData: DeviceBuildData = {
      MANUFACTURER: device.build.manufacturer,
      HARDWARE: device.build.hardware,
      MODEL: device.build.model,
      BOOTLOADER: device.build.bootloader,
      VERSION: version,
      PRODUCT: device.build.product,
      TAGS: device.build.tags,
      TYPE: device.build.type,
      USER: device.build.user,
      DISPLAY: device.build.display,
      BOARD: device.build.board,
      BRAND: device.build.brand,
      DEVICE: device.build.device,
      FINGERPRINT: device.build.fingerprint,
      HOST: device.build.host,
      ID: device.build.identifier,
    };

    const sensorStatus: DeviceSensorStatusData = {
      TYPE_GRAVITY: device.sensorStatus.typeGravity,
      TYPE_ACCELEROMETER: device.sensorStatus.typeAccelerometer,
      TYPE_MAGNETIC_FIELD: device.sensorStatus.typeMagneticField,
      TYPE_GYROSCOPE: device.sensorStatus.typeGyroscope,
    };

    const deviceMetadata: DeviceMetadata = helpers.removeObjectKeysByValues<DeviceMetadata>(
      {
        _id: {
          $oid: device.oid,
        },
        BUILD: deviceBuildData,
        SCREEN: screen,
        SENSOR_STATUS: sensorStatus,
        PERF_BENCH: perfBench,
        CRYPTO_PERF_BENCH: device.cryptoPerfBench,
        SENSOR: sensor,
      },
      [null],
    );

    return {
      deviceMetadata,
      androidId: device.deviceIdentifier,
      cookie: buildCookie,
    };
  }

  async setDeviceUsageLimit(id: number, usageLimit: number) {
    return this.deviceRepository.save({ id, usageLimit });
  }

  async refreshDevice(id: number) {
    await this.deviceRepository.manager.transaction(async (transaction) => {
      await transaction.save(DeviceFingerPrint, {
        id,
        usageLimit: helpers.getRandomNumberByRange(this.usageLimit.min, this.usageLimit.max),
        inUse: false,
      });
      const cookie = await transaction.findOne(Cookie, {
        where: { device: { id } },
        relations: { device: true },
        select: { id: true },
      });
      if (cookie) {
        await transaction.delete(Cookie, { id: cookie.id });
      }
    });
  }

  private async getRandomAvailableDevice() {
    return this.deviceRepository
      .createQueryBuilder()
      .where('usage_limit > :usageLimit', { usageLimit: 0 })
      .andWhere('in_use = :inUse', { inUse: false })
      .orderBy('RANDOM()')
      .getOne();
  }

  async getDevice(): Promise<any> {
    const inUseDevice = await this.deviceRepository.findOne({
      where: { inUse: true },
      select: { id: true, usageLimit: true, inUse: true },
      relations: { build: { version: true } },
    });

    if (inUseDevice?.usageLimit) return inUseDevice;

    const newDevice = await this.getRandomAvailableDevice();

    if (inUseDevice) {
      await this.refreshDevice(inUseDevice.id);
    }

    await this.deviceRepository.save({ id: newDevice.id, inUse: true });
    return this.getDevice();
  }
}
