import { Entity, Column, OneToOne, Index, OneToMany } from 'typeorm';
import { Cookie } from '../cookie/cookie.entity';
import { DeviceBuild } from '../device-build/device.build.entity';
import { DeviceScreen } from '../device-screen/device.screen.entity';
import { DeviceSensorStatus } from '../device-sensor-status/device.sensor.status.entity';
import { EntityInit } from '../../entity-init/entity.init';
import { DevicePerfBench } from '../device-perf-bench/device.perf.bench.entity';
import { DeviceSensor } from '../device-sensor/device.sensor.entity';

@Entity('device_fingerprint')
export class DeviceFingerPrint extends EntityInit {
  @Index({ unique: true })
  @Column({ nullable: false, type: 'varchar' })
  oid: string;

  @Column({ nullable: false, name: 'device_identifier', type: 'varchar' })
  deviceIdentifier: string;

  @Column({ nullable: false, name: 'crypto_perf_bench', type: 'text' })
  cryptoPerfBench: string;

  @Column({ nullable: false, type: 'int', name: 'usage_limit' })
  usageLimit: number;

  @Column({ nullable: false, default: false, type: 'boolean', name: 'in_use' })
  inUse: boolean;

  @OneToOne(() => Cookie, (cookie) => cookie.device, { cascade: true })
  cookie: Cookie;

  @OneToOne(() => DeviceBuild, (build) => build.deviceInfo, { cascade: true })
  build: DeviceBuild;

  @OneToOne(() => DeviceScreen, (screen) => screen.device, { cascade: true })
  screen: DeviceScreen;

  @OneToOne(() => DeviceSensorStatus, (sensorStatus) => sensorStatus.device, { cascade: true })
  sensorStatus: DeviceSensorStatus;

  @OneToMany(() => DevicePerfBench, (perfBench) => perfBench.device, { cascade: true })
  perfBench: DevicePerfBench[];

  @OneToMany(() => DeviceSensor, (sensor) => sensor.device, { cascade: true })
  sensor: DeviceSensor[];
}
