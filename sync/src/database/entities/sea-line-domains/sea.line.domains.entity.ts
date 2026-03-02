import { Column, Entity, Index, JoinColumn, ManyToOne } from 'typeorm';
import { Bots } from '../bots/bots.entity';
import { EntityInit } from '../entity-init/entity.init';

@Entity('sea_line_domains')
export class SeaLineDomains extends EntityInit {
  @Index({ unique: true })
  @Column({ nullable: false, type: 'varchar' })
  value: string;

  @Column({ nullable: false, type: 'boolean', name: 'is_active', default: true })
  isActive: boolean;

  @ManyToOne(() => Bots, (bot) => bot.seaLine, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'bots_id' })
  bot: Bots;
}
