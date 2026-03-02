import { AppConfig, BotsConnect } from '@types';
import dotenv from 'dotenv';
dotenv.config();

const env = process.env;

/**
 * Comment bot for disabling
 * USE WITH SEEDER "seed:run"
 */
export enum ActiveBots {
  MSC = 'msc',
  // HAPAG_LLOYD = 'hapag_lloyd',
  // MAERSK = 'maersk',
  // COSCO_SHIPPING = 'cosco_shipping',
  // YANG_MING = 'yang_ming',
  // ZIM = 'zim',
  // OOCL = 'oocl',
  // ONE = 'one',
  // EVERGREEN = 'evergreen',
  // CMA_CGM = 'cma_cgm',
}

const getBots = (): BotsConnect =>
  Object.values(ActiveBots).reduce((bots: BotsConnect, name) => {
    const prefix = name.toUpperCase();

    const address = env[prefix + '_BOT_ADDRESS'];
    const username = env[prefix + '_USER'];
    const password = env[prefix + '_PASSWORD'];

    if (address && username && password) {
      Object.assign(bots, {
        [name.toLowerCase()]: {
          address,
          auth: {
            username: username,
            password: password,
          },
        },
      });

      return bots;
    } else {
      console.error(`Missing env variables for bot: ${name}`);
    }
  }, {} as BotsConnect);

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
  telegram: {
    botUrl: env.TELEGRAM_BOT_URL,
    botNickname: env.TELEGRAM_BOT_NICKNAME,
    botToken: env.TELEGRAM_BOT_TOKEN,
  },
  crmControlService: {
    address: env.CRM_CONTROL_SERVICE_DOMAIN,
    auth: {
      username: env.CRM_CONTROL_SERVICE_USER,
      password: env.CRM_CONTROL_SERVICE_PASSWORD,
      key: env.CRM_ACCOUNT_PASSWORD_KEY,
    },
    tracking: {
      // min 0, max 23
      time: [6, 18], //UTC => 9, 21 Eu/Kiev
    },
  },
  crypto: {
    secretKey: env.AES_256_KEY,
    vector: parseInt(env.AES_256_VECTOR),
  },
  bots: getBots(),
});
