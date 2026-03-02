import { Entity, Column, OneToMany } from 'typeorm';
import { Min, Max } from 'class-validator';
import { EntityInit } from '../entity-init/entity.init';
import { WorkLogs } from '../work-logs/work.logs.entity';

@Entity('work_run')
export class WorkRun extends EntityInit {
  @Column({ nullable: false })
  @Min(0)
  @Max(23)
  hour: number;

  @OneToMany(() => WorkLogs, (workLogs) => workLogs.workRun, { cascade: true })
  workLogs: WorkLogs[];
}
