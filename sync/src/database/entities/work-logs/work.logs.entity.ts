import { Entity, Column, ManyToOne, JoinColumn } from 'typeorm';
import { EntityInit } from '../entity-init/entity.init';
import { NodeCredentials } from '../node-credentials/node.credentials.entity';
import { WorkRun } from '../work-run/work.run.entity';

@Entity('work_logs')
export class WorkLogs extends EntityInit {
  @Column({ nullable: false, type: 'varchar' })
  date: string;

  @Column({ nullable: false, default: false, type: 'boolean', name: 'is_processed' })
  isProcessed: boolean;

  @ManyToOne(() => NodeCredentials, (nodeCredentials) => nodeCredentials.workLogs, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'node_credentials_id' })
  nodeCredentials: NodeCredentials;

  @ManyToOne(() => WorkRun, (workRun) => workRun.workLogs, { onDelete: 'SET NULL' })
  @JoinColumn({ name: 'work_run_id' })
  workRun: WorkRun;
}
