import { DataSourceOptions } from 'typeorm';

export interface Database {
  connection: DataSourceOptions;
}

export interface JwtOptions {
  secret: string;
  expiresIn: string;
}

export interface Telegram {
  botUrl: string;
  botNickname: string;
  botToken: string;
}

export interface AppAuth {
  user: string;
  password: string;
  salt: number;
}

export interface Crypto {
  secretKey: string;
  vector: number;
}

export interface Api {
  url: {
    booking: string;
    containersList: string;
    container: string;
    containerEta: string;
  };
}

export interface AppConfig {
  port: number;
  database: Database;
  jwtOptions: JwtOptions;
  telegram: Telegram;
  proxy: any; // temp
  appAuth: AppAuth;
  api: Api;
  crypto: Crypto;
  synchronizerUrl: string;
}
