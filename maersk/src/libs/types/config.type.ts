import { DataSourceOptions } from 'typeorm';
import puppeteerConfig from '../../config/puppeteer/puppeteer.config.json';

export interface Database {
  connection: DataSourceOptions;
}

export interface Telegram {
  botUrl: string;
  botNickname: string;
  botToken: string;
}

export interface Api {
  url: string;
}

export interface ParserOptions {
  config: typeof puppeteerConfig;
  headless: boolean | 'new';
  devtools: boolean;
}

export interface AppAuth {
  user: string;
  password: string;
  salt: number;
}

export interface JwtOptions {
  secret: string;
  expiresIn: string;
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
  proxy: any;
  appAuth: AppAuth;
  api: Api;
  parserOptions: ParserOptions;
  crypto: Crypto;
  synchronizerUrl: string;
}
