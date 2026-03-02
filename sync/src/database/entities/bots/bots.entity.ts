import { Entity, Column, Index, OneToMany, OneToOne } from 'typeorm';
import { BotName } from '@types';
import { BotCredentials } from '../bot-credentials/bot.credentials.entity';
import { EntityInit } from '../entity-init/entity.init';
import { SeaLineDomains } from '../sea-line-domains/sea.line.domains.entity';
import { BotSeaLinePatterns } from '../bot-sea-line-patterns/bot.sea.line.patterns.entity';

@Entity('bots')
export class Bots extends EntityInit {
  @Index({ unique: true })
  @Column({ nullable: false, type: 'varchar' })
  name: BotName;

  @Column({ nullable: false, type: 'boolean', name: 'is_active', default: true })
  isActive: boolean;

  @OneToMany(() => SeaLineDomains, (seaLine) => seaLine.bot)
  seaLine: SeaLineDomains[];

  @OneToMany(() => BotSeaLinePatterns, (seaLinePatternLib) => seaLinePatternLib.bot)
  seaLinePatternLib: BotSeaLinePatterns[];

  @OneToOne(() => BotCredentials, (botCredentials) => botCredentials.bot)
  botCredentials: BotCredentials;
}
