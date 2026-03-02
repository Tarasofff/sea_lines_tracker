import { Entity, Column, BeforeInsert, BeforeUpdate, Index, OneToOne, JoinColumn, ManyToOne, AfterLoad } from 'typeorm';
import { Role } from '../role/role.entity';
import { Token } from '../token/token.entity';
import { EntityInit } from '../entity-init/entity.init';
import { encryptAes256CbcBase64, decryptAes256CbcBase64 } from 'src/core/crypto';

@Entity('user')
export class User extends EntityInit {
  @Index({ unique: true })
  @Column({ nullable: false, type: 'varchar' })
  username: string;

  @Column({ nullable: false, type: 'varchar' })
  password: string;

  @OneToOne(() => Token, (token) => token.user, { cascade: true })
  token: Token;

  @ManyToOne(() => Role, (role) => role.user)
  @JoinColumn()
  role: Role;

  @BeforeInsert()
  @BeforeUpdate()
  encryptPassword() {
    this.password = encryptAes256CbcBase64(this.password);
  }

  @AfterLoad()
  decryptPassword() {
    this.password = decryptAes256CbcBase64(this.password);
  }
}
