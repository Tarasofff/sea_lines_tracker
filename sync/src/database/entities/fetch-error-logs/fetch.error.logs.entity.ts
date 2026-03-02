import { Column, Entity, JoinColumn, OneToOne } from 'typeorm';
import { EntityInit } from '../entity-init/entity.init';
import { FetchRequestLogs } from '../fetch-request-logs/fetch.request.logs.entity';

@Entity('fetch_error_logs')
export class FetchErrorLogs extends EntityInit {
  @Column({ nullable: true, type: 'jsonb' })
  error: any;

  @OneToOne(() => FetchRequestLogs, (fetchHistory) => fetchHistory.fetchError, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'fetch_request_logs_id' })
  fetchHistory: FetchRequestLogs;
}
