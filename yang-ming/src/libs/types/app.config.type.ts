import { DataSourceOptions } from 'typeorm';

export interface Database {
  connection: DataSourceOptions;
}

export interface JWT {
  secret: string;
  expiresIn: string;
}

export interface Telegram {
  botUrl: string;
  botNickname: string;
  botToken: string;
}

export interface JwtOptions {
  secret: string;
  expiresIn: string;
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
    authUrl: string;
    bookingUrl: string;
  };
  auth: {
    clientId: string;
    clientSecret: string;
  };
  searchSecretKey: string;
}

export interface AppConfig {
  port: number;
  database: Database;
  jwtOptions: JwtOptions;
  telegram: Telegram;
  proxy: any;
  appAuth: AppAuth;
  api: Api;
  crypto: Crypto;
  synchronizerUrl: string;
}
