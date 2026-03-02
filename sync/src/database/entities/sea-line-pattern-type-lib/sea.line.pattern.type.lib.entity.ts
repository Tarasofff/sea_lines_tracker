import { Entity, Index, Column, OneToMany } from 'typeorm';
import { EntityInit } from '../entity-init/entity.init';
import { BotSeaLinePatterns } from '../bot-sea-line-patterns/bot.sea.line.patterns.entity';
import { PatternTypeValue } from '@types';

@Entity('sea_line_pattern_type_lib')
export class SeaLinePatternTypeLib extends EntityInit {
  @Index({ unique: true })
  @Column({ nullable: false, type: 'varchar' })
  value: PatternTypeValue;

  @OneToMany(() => BotSeaLinePatterns, (seaLinePatternLib) => seaLinePatternLib.seaLinePatternTypeLib)
  seaLinePatternLib: BotSeaLinePatterns[];
}
