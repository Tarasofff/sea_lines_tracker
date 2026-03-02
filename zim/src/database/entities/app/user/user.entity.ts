import { Entity, Column, Index, BeforeInsert, BeforeUpdate } from 'typeorm';
import { EntityInit } from '../../entity-init/entity.init';
import * as bcrypt from 'bcryptjs';
import appConfig from 'src/config/app/app.config';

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
