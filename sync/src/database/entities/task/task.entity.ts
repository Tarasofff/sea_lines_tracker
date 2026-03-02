import { Entity, Column, JoinColumn, ManyToOne, OneToMany } from 'typeorm';
import { EntityInit } from '../entity-init/entity.init';
import { NodeCredentials } from '../node-credentials/node.credentials.entity';
import { TaskType } from '../task-type/task.type.entity';
import { BotTask } from '../bot-task/bot.task.entity';
import { CrmNodeRequestLogs } from '../crm-node-request-logs/crm.node.request.logs.entity';

@Entity('task')
export class Task extends EntityInit {
  @Column({ nullable: false, name: 'crm_deal_id' })
  crmDealId: number;

  @Column({ nullable: false, name: 'tracking_number' })
  trackingNumber: string;

  @Column({ type: 'boolean', nullable: false, default: false, name: 'is_complete' })
  isComplete: boolean;

  @Column({ type: 'boolean', nullable: false, default: true, name: 'is_sea_line_defined' })
  isSeaLineDefined: boolean;

  @ManyToOne(() => NodeCredentials, (nodeCredentials) => nodeCredentials.task, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'node_credentials_id' })
  nodeCredentials: NodeCredentials;

  @ManyToOne(() => TaskType, (type) => type.task)
  @JoinColumn({ name: 'task_type_id' })
  type: TaskType;

  @OneToMany(() => BotTask, (botTask) => botTask.task, { cascade: true })
  botTask: BotTask[];

  @OneToMany(() => CrmNodeRequestLogs, (nodeTaskLog) => nodeTaskLog.task, { cascade: true })
  nodeTaskLog: CrmNodeRequestLogs[];
}
