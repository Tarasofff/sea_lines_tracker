import { Column, Entity, JoinColumn, ManyToOne, OneToOne } from 'typeorm';
import { EntityInit } from '../entity-init/entity.init';
import { BotCredentials } from '../bot-credentials/bot.credentials.entity';
import { Task } from '../task/task.entity';
import { BotTaskResponseLogs } from '../bot-task-response-logs/bot.task.response.logs.entity';

@Entity('bot_task')
export class BotTask extends EntityInit {
  @Column({ nullable: false, type: 'boolean', default: false })
  updated: boolean;

  @ManyToOne(() => BotCredentials, (botCredentials) => botCredentials.botTask, { onDelete: 'CASCADE', nullable: false })
  @JoinColumn({ name: 'bot_credentials_id' })
  botCredentials: BotCredentials;

  @Column({ nullable: false, name: 'bot_response_task_id' })
  botResponseTaskId: number;

  @ManyToOne(() => Task, (task) => task.botTask, { onDelete: 'CASCADE', nullable: false })
  @JoinColumn({ name: 'task_id' })
  task: Task;

  @OneToOne(() => BotTaskResponseLogs, (botTaskLog) => botTaskLog.botTask, { cascade: true })
  botTaskLog: BotTaskResponseLogs;
}
