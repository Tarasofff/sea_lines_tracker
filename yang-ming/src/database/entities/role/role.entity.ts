import { Entity, Column, OneToMany, Index } from 'typeorm';
import { User } from '../user/user.entity';
import { UserRoleValue } from 'src/libs/types';
import { EntityInit } from '../entity-init/entity.init';

@Entity('role')
export class Role extends EntityInit {
  @Index({ unique: true })
  @Column({ nullable: false, type: 'varchar' })
  value: UserRoleValue;

  @OneToMany(() => User, (user) => user.role)
  user: User[];
}
