import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Seeder } from 'nestjs-seeder';
import { DeepPartial, Repository } from 'typeorm';
import { ConsoleLoggerService } from 'src/app/logger/service/console-logger/console.logger.service';
import {
  DeviceFingerPrint,
  DeviceBuild,
  DeviceBuildVersion,
  DevicePerfBench,
  DeviceScreen,
  DeviceSensor,
  DeviceSensorStatus,
} from 'src/database/entities';
import { AppConfig, DefaultLimits, DeviceMetadata, SensorOptions } from 'src/libs/types';
import { GenIfv, GetRandomDevice } from 'src/libs/akamai/akamai-sensor-builder/akamai-sensor-builder';
import helpers from 'src/core/helpers';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class SensorDataSeeder implements Seeder {
  private usageLimit: DefaultLimits;

  constructor(
    @InjectRepository(DeviceFingerPrint) private readonly deviceRepository: Repository<DeviceFingerPrint>,
    private readonly configService: ConfigService<AppConfig>,
    private readonly loggerService: ConsoleLoggerService,
  ) {
    this.usageLimit = this.configService.get<SensorOptions>('sensorOptions').device.usageLimit;
  }

  private isObject(value: any): value is object {
    return value !== null && typeof value === 'object' && !Array.isArray(value);
  }

  private isValidValue(value: any): boolean {
    return value !== '' && value !== 'null' && value !== 'unknown';
  }

  private isValidDevice(device: DeepPartial<DeviceMetadata>) {
    if (!this.isObject(device)) return this.isValidValue(device);

    for (const key in device) {
      if (device.hasOwnProperty(key)) {
        const value = device[key];
        if (Array.isArray(value)) {
          for (const item of value) {
            if (!this.isValidDevice(item)) {
              return false;
            }
          }
        } else if (this.isObject(value)) {
          if (!this.isValidDevice(value)) {
            return false;
          }
        } else {
          if (!this.isValidValue(value)) {
            return false;
          }
        }
      }
    }

    return true;
  }

  isAvailableAndroidVersion(version: string, minVersion = 8) {
    const majorVersion = version.split('.').at(0);
    if (Number(majorVersion) >= minVersion) {
      return true;
    }
    return false;
  }

  async seed(): Promise<void> {
    try {
      let deviceIndex = 0;

      for (;;) {
        const device: DeviceMetadata = GetRandomDevice(deviceIndex);
        if (!device) return;

        const isValidDevice = this.isValidDevice(device);

        if (isValidDevice) {
          try {
            const {
              _id: { $oid },
              BUILD: {
                MANUFACTURER,
                HARDWARE,
                MODEL,
                BOOTLOADER,
                VERSION: { RELEASE, CODENAME, INCREMENTAL, SDK_INT },
                PRODUCT,
                TAGS,
                TYPE,
                USER,
                DISPLAY,
                BOARD,
                BRAND,
                DEVICE,
                FINGERPRINT,
                HOST,
                ID,
              },
              SCREEN: { heightPixels, widthPixels, density, xdpi, ydpi, densityDpi, scaledDensity },
              SENSOR,
              SENSOR_STATUS: { TYPE_GRAVITY, TYPE_ACCELEROMETER, TYPE_MAGNETIC_FIELD, TYPE_GYROSCOPE },
              PERF_BENCH,
              CRYPTO_PERF_BENCH,
            } = device;

            if (PERF_BENCH.length && SENSOR.length && this.isAvailableAndroidVersion(RELEASE)) {
              await this.deviceRepository.manager.transaction(async (transaction) => {
                const existDevice = await transaction.findOne(DeviceFingerPrint, { where: { oid: $oid } });
                if (!existDevice) {
                  const version = await transaction.save(DeviceBuildVersion, {
                    release: RELEASE,
                    codename: CODENAME,
                    incremental: INCREMENTAL,
                    sdkInt: SDK_INT,
                  });

                  const build = await transaction.save(DeviceBuild, {
                    manufacturer: MANUFACTURER,
                    hardware: HARDWARE,
                    model: MODEL,
                    bootloader: BOOTLOADER,
                    product: PRODUCT,
                    tags: TAGS,
                    type: TYPE,
                    user: USER,
                    display: DISPLAY,
                    board: BOARD,
                    brand: BRAND,
                    device: DEVICE,
                    fingerprint: FINGERPRINT,
                    host: HOST,
                    identifier: ID,
                    version,
                  });

                  const screen = await transaction.save(DeviceScreen, {
                    heightPixels,
                    widthPixels,
                    density,
                    xdpi,
                    ydpi,
                    densityDpi,
                    scaledDensity,
                  });

                  const sensorStatus = await transaction.save(DeviceSensorStatus, {
                    typeGravity: TYPE_GRAVITY,
                    typeAccelerometer: TYPE_ACCELEROMETER,
                    typeMagneticField: TYPE_MAGNETIC_FIELD,
                    typeGyroscope: TYPE_GYROSCOPE,
                  });

                  const savedDevice = await transaction.save(DeviceFingerPrint, {
                    oid: $oid,
                    deviceIdentifier: GenIfv(SDK_INT),
                    cryptoPerfBench: CRYPTO_PERF_BENCH,
                    usageLimit: helpers.getRandomNumberByRange(this.usageLimit.min, this.usageLimit.max),
                    build,
                    screen,
                    sensorStatus,
                  });

                  for (const bench of PERF_BENCH) {
                    if (bench.trim().length) {
                      await transaction.save(DevicePerfBench, { value: bench, device: savedDevice });
                    }
                  }

                  for (const sensor of SENSOR) {
                    if (sensor?.delay && sensor?.accuracy && sensor?.type && sensor?.x && sensor?.y && sensor?.z) {
                      await transaction.save(DeviceSensor, {
                        device: savedDevice,
                        delay: sensor.delay,
                        accuracy: sensor.accuracy,
                        type: sensor.type,
                        x: sensor.x,
                        y: sensor.y,
                        z: sensor.z,
                      });
                    }
                  }
                }
              });
            }
          } catch (error) {
            this.loggerService.error(error, null, `Invalid device`);
          }
        }

        ++deviceIndex;
      }
    } catch (error) {
      this.loggerService.error(error, null, `Sensor data seeder error`);
    }
  }

  async drop(): Promise<void> {
    try {
      await this.deviceRepository.delete({});
    } catch (error) {
      this.loggerService.error(error, null, `Sensor data seeder error`);
    }
  }
}
