import { Entity, Column, Index } from 'typeorm';
import { EntityInit } from '../entity-init/entity.init';

@Entity('user_agent')
export class UserAgent extends EntityInit {
  @Index({ unique: true })
  @Column({ type: 'varchar', nullable: false })
  agent: string;
}
