import { Entity, Column, OneToOne, JoinColumn } from 'typeorm';
import { DeviceFingerPrint } from '../device/device.entity';
import { DeviceBuildVersion } from '../device-build-version/device.build.version.entity';
import { EntityInit } from '../../entity-init/entity.init';

@Entity('device_build')
export class DeviceBuild extends EntityInit {
  @Column({ nullable: false, type: 'varchar' })
  manufacturer: string;

  @Column({ nullable: false, type: 'varchar' })
  hardware: string;

  @Column({ nullable: false, type: 'varchar' })
  model: string;

  @Column({ nullable: false, type: 'varchar' })
  bootloader: string;

  @Column({ nullable: false, type: 'varchar' })
  product: string;

  @Column({ nullable: false, type: 'varchar' })
  tags: string;

  @Column({ nullable: false, type: 'varchar' })
  type: string;

  @Column({ nullable: false, type: 'varchar' })
  user: string;

  @Column({ nullable: false, type: 'varchar' })
  display: string;

  @Column({ nullable: false, type: 'varchar' })
  board: string;

  @Column({ nullable: false, type: 'varchar' })
  brand: string;

  @Column({ nullable: false, type: 'varchar' })
  device: string;

  @Column({ nullable: false, type: 'varchar' })
  fingerprint: string;

  @Column({ nullable: false, type: 'varchar' })
  host: string;

  @Column({ nullable: false, type: 'varchar' })
  identifier: string;

  @OneToOne(() => DeviceFingerPrint, (device) => device.build)
  @JoinColumn({ name: 'device_id' })
  deviceInfo: DeviceFingerPrint;

  @OneToOne(() => DeviceBuildVersion, (version) => version.build, { cascade: true })
  version: DeviceBuildVersion;
}
