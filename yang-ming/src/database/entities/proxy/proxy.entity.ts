import { Entity, Column, Index, AfterLoad, BeforeInsert, BeforeUpdate } from 'typeorm';
import { EntityInit } from '../entity-init/entity.init';
import { encryptAes256CbcBase64, decryptAes256CbcBase64 } from 'src/core/crypto';

@Entity('proxy')
@Index(['port', 'host'], { unique: true })
export class Proxy extends EntityInit {
  @Column({ nullable: false, type: 'varchar' })
  port: string;

  @Column({ nullable: false, type: 'varchar' })
  host: string;

  @Column({ nullable: false, type: 'varchar' })
  login: string;

  @Column({ nullable: false, type: 'varchar' })
  password: string;

  @Column({ nullable: false, default: true, type: 'boolean', name: 'is_active' })
  isActive: boolean;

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
