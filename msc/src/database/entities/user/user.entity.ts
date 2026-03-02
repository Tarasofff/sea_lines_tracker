import appConfig from 'src/config/app/app.config';
import { Entity, Column, BeforeInsert, BeforeUpdate, Index } from 'typeorm';
import * as bcrypt from 'bcryptjs';
import { EntityInit } from '../entity-init/entity.init';

@Entity('user')
export class User extends EntityInit {
  @Index({ unique: true })
  @Column({ nullable: false, type: 'varchar' })
  username: string;

  @Column({ nullable: false, type: 'varchar' })
  password: string;

  @BeforeInsert()
  @BeforeUpdate()
  async hashPassword() {
    const hash = await bcrypt.hash(this.password, appConfig().appAuth.salt);
    this.password = hash;
  }
}
