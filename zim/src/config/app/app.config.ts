import { AppConfig } from 'src/libs/types';
import dotenv from 'dotenv';
dotenv.config();

const env = process.env;

export default (): AppConfig => ({
  port: parseInt(env.PORT),
  database: {
    connection: {
      type: 'postgres',
      host: env.POSTGRES_HOST,
      database: env.POSTGRES_DB,
      port: parseInt(env.POSTGRES_PORT),
      username: env.POSTGRES_USER,
      password: env.POSTGRES_PASSWORD,
      migrationsTableName: 'migrations',
      entities: [`dist/database/entities/**/*.entity.js`],
      migrations: [`dist/database/migrations/**/*-migration.js`],
      synchronize: false,
    },
  },
  jwtOptions: {
    secret: env.JWT_SECRET,
    expiresIn: '48h',
  },
  appAuth: {
    user: env.APP_USER,
    password: env.APP_PASSWORD,
    salt: parseInt(env.BCRYPT_SALT),
  },
  telegram: {
    botUrl: env.TELEGRAM_BOT_URL,
    botNickname: env.TELEGRAM_BOT_NICKNAME,
    botToken: env.TELEGRAM_BOT_TOKEN,
  },
  proxy: {
    host: env.PROXY_HOST,
    port: parseInt(env.PROXY_PORT),
    login: env.PROXY_LOGIN,
    password: env.PROXY_PASSWORD,
  },
  apiConfig: {
    url: {
      trackingData: 'https://zmap.zim.com/prod/publiczimobile/zimsearchtracing',
    },
    akamai: {
      publicKey: env.AKAMAI_PUBLIC_KEY,
    },
  },
  crypto: {
    secretKey: env.AES_256_KEY,
    vector: parseInt(env.AES_256_VECTOR),
  },
  synchronizerUrl: 'http://sync:1110/proxy',
  sensorOptions: {
    device: {
      usageLimit: {
        min: 20,
        max: 30,
      },
    },
  },
  taskProcessingOptions: {
    processingDelayRangeMs: {
      min: 4000,
      max: 6000,
    },
  },
});
