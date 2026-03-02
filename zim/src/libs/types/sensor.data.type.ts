import { DefaultLimits } from './common.type';

export interface DeviceIdData {
  $oid?: string;
}

export interface DeviceVersionData {
  RELEASE?: string;
  CODENAME?: string;
  INCREMENTAL?: string;
  SDK_INT?: number;
}

export interface DeviceBuildData {
  MANUFACTURER?: string;
  HARDWARE?: string;
  MODEL?: string;
  BOOTLOADER?: string;
  VERSION?: DeviceVersionData;
  PRODUCT?: string;
  TAGS?: string;
  TYPE?: string;
  USER?: string;
  DISPLAY?: string;
  BOARD?: string;
  BRAND?: string;
  DEVICE?: string;
  FINGERPRINT?: string;
  HOST?: string;
  ID?: string;
}

export interface DeviceScreenData {
  heightPixels?: number;
  widthPixels?: number;
  density?: number;
  xdpi?: number;
  ydpi?: number;
  densityDpi?: number;
  scaledDensity?: number;
}

export interface DeviceSensorData {
  delay?: number;
  accuracy?: number;
  type?: number;
  x?: number;
  y?: number;
  z?: number;
}

export interface DeviceSensorStatusData {
  TYPE_GRAVITY?: boolean;
  TYPE_ACCELEROMETER?: boolean;
  TYPE_MAGNETIC_FIELD?: boolean;
  TYPE_GYROSCOPE?: boolean;
}

export interface DeviceMetadata {
  _id?: DeviceIdData;
  BUILD?: DeviceBuildData;
  SCREEN?: DeviceScreenData;
  SENSOR?: DeviceSensorData[];
  SENSOR_STATUS?: DeviceSensorStatusData;
  PERF_BENCH?: string[];
  CRYPTO_PERF_BENCH?: string;
}

export interface DeviceMetadataWithAndroidId {
  deviceMetadata: DeviceMetadata;
  androidId: string;
  cookie: string;
}

export interface DeviceOptions {
  usageLimit: DefaultLimits;
}

export interface SensorOptions {
  device: DeviceOptions;
}
