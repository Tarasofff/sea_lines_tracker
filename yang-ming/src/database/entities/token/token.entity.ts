import { Entity, Column, OneToOne, JoinColumn } from 'typeorm';
import { User } from '../user/user.entity';
import { EntityInit } from '../entity-init/entity.init';

@Entity('token')
export class Token extends EntityInit {
  @Column({ nullable: false })
  token: string;

  @Column({ nullable: true, name: 'expires_at' })
  expiresAt: number;

  @OneToOne(() => User, (user) => user.token)
  @JoinColumn({ name: 'user_id' })
  user: User;
}
