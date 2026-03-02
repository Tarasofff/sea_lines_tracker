import { Entity, Column, AfterLoad, BeforeInsert, BeforeUpdate, OneToMany, Index } from 'typeorm';
import { decryptAes256CbcBase64, encryptAes256CbcBase64 } from 'src/core/crypto';
import { EntityInit } from '../entity-init/entity.init';
import { NodeCredentials } from '../node-credentials/node.credentials.entity';

@Entity('control_service_credentials')
export class ControlServiceCredentials extends EntityInit {
  @Index({ unique: true })
  @Column({ nullable: false, type: 'varchar' })
  address: string;

  @Column({ nullable: false, type: 'varchar' })
  login: string;

  @Column({ nullable: false, type: 'varchar' })
  password: string;

  @Column({ nullable: true, type: 'varchar' })
  token: string;

  @OneToMany(() => NodeCredentials, (nodeCredentials) => nodeCredentials.controlServiceCredentials)
  nodeCredentials: NodeCredentials[];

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
