import { DataSourceOptions } from 'typeorm';
import { SensorOptions } from './sensor.data.type';
import { TaskProcessingOptions } from './task.type';
import { JwtOptions } from './token.type';
import { Telegram } from './logger.type';

export interface Database {
  connection: DataSourceOptions;
}

export interface AppAuth {
  user: string;
  password: string;
  salt: number;
}

export interface AkamaiConfig {
  publicKey: string;
}

export interface ApiConfig {
  url: {
    trackingData: string;
  };
  akamai: AkamaiConfig;
}

export interface Crypto {
  secretKey: string;
  vector: number;
}

export interface AppConfig {
  port: number;
  database: Database;
  jwtOptions: JwtOptions;
  telegram: Telegram;
  proxy: any; //temp
  appAuth: AppAuth;
  apiConfig: ApiConfig;
  crypto: Crypto;
  synchronizerUrl: string;
  sensorOptions: SensorOptions;
  taskProcessingOptions: TaskProcessingOptions;
}
