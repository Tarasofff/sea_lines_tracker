import { ActiveBots } from '@app-config';

export type BotName = (typeof ActiveBots)[keyof typeof ActiveBots];

export type BotsConnect = {
  [key in BotName]: {
    address: string;
    auth: {
      username: string;
      password: string;
    };
  };
};

export interface BotAuthorization {
  data: {
    expiresAt: Date;
    token: string;
  };
}
