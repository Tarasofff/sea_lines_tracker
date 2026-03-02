import { Entity, Column, JoinColumn, OneToOne } from 'typeorm';
import { DeviceFingerPrint } from '../device/device.entity';
import { EntityInit } from '../../entity-init/entity.init';

@Entity('cookie')
export class Cookie extends EntityInit {
  @Column({ nullable: true, type: 'text' })
  dtCookie: string;

  @Column({ nullable: true, type: 'text' })
  _abck: string;

  @Column({ nullable: true, type: 'text' })
  ak_bmsc: string;

  @Column({ nullable: true, type: 'text' })
  bm_sz: string;

  @Column({ nullable: true, type: 'text' })
  bm_sv: string;

  @OneToOne(() => DeviceFingerPrint, (device) => device.cookie)
  @JoinColumn({ name: 'device_id' })
  device: DeviceFingerPrint;
}
