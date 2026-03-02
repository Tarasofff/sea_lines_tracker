import { BotsConnect } from '@types';
import { DataSourceOptions } from 'typeorm';

export interface Database {
  connection: DataSourceOptions;
}

export interface Telegram {
  botUrl: string;
  botNickname: string;
  botToken: string;
}

export interface CrmControlService {
  address: string;
  auth: {
    username: string;
    password: string;
    key: string;
  };
  tracking: {
    time: number[];
  };
}

export interface Crypto {
  secretKey: string;
  vector: number;
}

export interface AppConfig {
  port: number;
  database: Database;
  telegram: Telegram;
  crmControlService: CrmControlService;
  crypto: Crypto;
  bots: BotsConnect;
}
