import { Entity, Column, Index, OneToMany } from 'typeorm';
import { UserAgentCounter } from '../user-agent-counter/user.agent.counter.entity';
import { EntityInit } from '../entity-init/entity.init';

@Entity('user_agent')
export class UserAgent extends EntityInit {
  @Index({ unique: true })
  @Column({ type: 'varchar', nullable: false })
  agent: string;

  @OneToMany(() => UserAgentCounter, (counter) => counter.userAgent)
  counter: UserAgentCounter[];
}
