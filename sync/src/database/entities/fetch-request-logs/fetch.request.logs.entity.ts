import { Column, Entity, OneToOne } from 'typeorm';
import { EntityInit } from '../entity-init/entity.init';
import { FetchErrorLogs } from '../fetch-error-logs/fetch.error.logs.entity';

@Entity('fetch_request_logs')
export class FetchRequestLogs extends EntityInit {
  @Column({ nullable: false, type: 'boolean', default: false, name: 'is_success' })
  isSuccess: boolean;

  @Column({ nullable: false, type: 'varchar' })
  url: string;

  @Column({ nullable: true, type: 'jsonb' })
  headers: string;

  @Column({ nullable: true, type: 'jsonb' })
  body: string;

  @OneToOne(() => FetchErrorLogs, (fetchError) => fetchError.fetchHistory, { cascade: true })
  fetchError: FetchErrorLogs;
}
