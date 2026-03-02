import { Entity, Column, AfterLoad, Index, JoinColumn, ManyToOne, OneToMany } from 'typeorm';
import { decryptAesCbcPkcs7 } from 'src/core/crypto';
import { ControlServiceCredentials } from '../control-service-credentials/control.service.credentials.entity';
import { EntityInit } from '../entity-init/entity.init';
import { Task } from '../task/task.entity';
import { WorkLogs } from '../work-logs/work.logs.entity';

@Entity('node_credentials')
export class NodeCredentials extends EntityInit {
  @Index({ unique: true })
  @Column({ type: 'varchar', nullable: false })
  uuid: string;

  @Column({ type: 'varchar', nullable: false })
  email: string;

  @Column({ type: 'varchar', nullable: false })
  password: string;

  @Column({ type: 'varchar', nullable: false })
  domain: string;

  @Column({ type: 'boolean', nullable: false, default: true, name: 'is_active' })
  isActive: boolean;

  @Column({ nullable: true, type: 'varchar' })
  token: string;

  @OneToMany(() => WorkLogs, (logs) => logs.nodeCredentials)
  workLogs: WorkLogs[];

  @ManyToOne(
    () => ControlServiceCredentials,
    (controlServiceCredentials) => controlServiceCredentials.nodeCredentials,
    { onDelete: 'CASCADE' },
  )
  @JoinColumn({ name: 'control_service_credentials_id' })
  controlServiceCredentials: ControlServiceCredentials;

  @OneToMany(() => Task, (task) => task.nodeCredentials)
  task: Task[];

  @AfterLoad()
  decryptPassword() {
    this.password = decryptAesCbcPkcs7(this.password);
  }
}
