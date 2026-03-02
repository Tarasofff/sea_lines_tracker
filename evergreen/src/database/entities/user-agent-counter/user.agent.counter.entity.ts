import { Entity, Column, JoinColumn, ManyToOne } from 'typeorm';
import { EntityInit } from '../entity-init/entity.init';
import { UserAgent } from '../user-agent/user.agent.entity';

@Entity('user_agent_counter')
export class UserAgentCounter extends EntityInit {
  @Column({ nullable: false, type: 'int', default: 1 })
  count: number;

  @ManyToOne(() => UserAgent, (userAgent) => userAgent.counter)
  @JoinColumn({ name: 'user_agent_id' })
  userAgent: UserAgent;
}
