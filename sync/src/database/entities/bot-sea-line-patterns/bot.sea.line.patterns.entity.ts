import { Entity, Index, Column, JoinColumn, ManyToOne } from 'typeorm';
import { EntityInit } from '../entity-init/entity.init';
import { SeaLinePatternTypeLib } from '../sea-line-pattern-type-lib/sea.line.pattern.type.lib.entity';
import { Bots } from '../bots/bots.entity';
import { defaultPatternPrefix } from 'src/app/bots/constants';

@Entity('bot_sea_line_patterns')
@Index(['length', 'prefix', 'bot.id'], { unique: true })
export class BotSeaLinePatterns extends EntityInit {
  @Column({ nullable: true, type: 'varchar', default: defaultPatternPrefix })
  prefix: string;

  @Column({ nullable: false, type: 'int' })
  length: number;

  @ManyToOne(() => SeaLinePatternTypeLib, (seaLinePatternTypeLib) => seaLinePatternTypeLib.seaLinePatternLib)
  @JoinColumn({ name: 'sea_line_pattern_type_id' })
  seaLinePatternTypeLib: SeaLinePatternTypeLib;

  @ManyToOne(() => Bots, (bot) => bot.seaLinePatternLib)
  @JoinColumn({ name: 'bots_id' })
  bot: Bots;
}
