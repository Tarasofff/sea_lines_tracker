import { Entity, Column, OneToOne, JoinColumn } from 'typeorm';
import { DeviceBuild } from '../device-build/device.build.entity';
import { EntityInit } from '../../entity-init/entity.init';

@Entity('device_build_version')
export class DeviceBuildVersion extends EntityInit {
  @Column({ nullable: false, type: 'varchar' })
  release: string;

  @Column({ nullable: false, type: 'varchar' })
  codename: string;

  @Column({ nullable: false, type: 'varchar' })
  incremental: string;

  @Column({ nullable: false, type: 'int', name: 'sdk_int' })
  sdkInt: number;

  @OneToOne(() => DeviceBuild, (build) => build.version)
  @JoinColumn({ name: 'device_build_id' })
  build: DeviceBuild;
}
