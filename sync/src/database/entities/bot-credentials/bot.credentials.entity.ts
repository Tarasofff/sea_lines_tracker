import { Entity, Column, AfterLoad, BeforeInsert, BeforeUpdate, JoinColumn, OneToOne, OneToMany } from 'typeorm';
import { decryptAes256CbcBase64, encryptAes256CbcBase64 } from 'src/core/crypto';
import { Bots } from '../bots/bots.entity';
import { EntityInit } from '../entity-init/entity.init';
import { BotTask } from '../bot-task/bot.task.entity';

@Entity('bot_credentials')
export class BotCredentials extends EntityInit {
  @Column({ nullable: false, type: 'varchar' })
  address: string;

  @Column({ nullable: false, type: 'varchar' })
  login: string;

  @Column({ nullable: false, type: 'varchar' })
  password: string;

  @Column({ nullable: true, type: 'varchar' })
  token: string;

  @OneToOne(() => Bots, (bot) => bot.seaLine, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'bots_id' })
  bot: Bots;

  @OneToMany(() => BotTask, (botTask) => botTask.botCredentials, { cascade: true })
  botTask: BotTask[];

  @BeforeInsert()
  @BeforeUpdate()
  encryptPassword() {
    this.password = encryptAes256CbcBase64(this.password);
  }

  @AfterLoad()
  decryptPassword() {
    this.password = decryptAes256CbcBase64(this.password);
  }
}
