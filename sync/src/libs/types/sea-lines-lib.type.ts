import { ActiveBots } from '@app-config';

type Bot = {
  [K in ActiveBots]?: any;
};

export type SeaLinesDomains = Partial<Bot> & Record<string, any>;
