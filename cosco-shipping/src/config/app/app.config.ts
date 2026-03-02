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
    expiresIn: '24h',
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
  api: {
    url: {
      booking: 'https://elines.coscoshipping.com/ebtracking/public/booking',
      containersList: 'https://elines.coscoshipping.com/ebtracking/public/booking/containers',
      container: 'https://elines.coscoshipping.com/ebtracking/public/containers',
      containerEta: 'https://elines.coscoshipping.com/ebtracking/public/container/eta',
    },
  },
  crypto: {
    secretKey: env.AES_256_KEY,
    vector: parseInt(env.AES_256_VECTOR),
  },
  synchronizerUrl: 'http://sync:1110/proxy',
});
