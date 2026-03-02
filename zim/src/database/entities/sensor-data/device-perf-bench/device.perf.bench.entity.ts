import { Entity, Column, JoinColumn, ManyToOne } from 'typeorm';
import { EntityInit } from '../../entity-init/entity.init';
import { DeviceFingerPrint } from '../device/device.entity';

@Entity('device_perf_bench')
export class DevicePerfBench extends EntityInit {
  @Column({ nullable: false, type: 'text' })
  value: string;

  @ManyToOne(() => DeviceFingerPrint, (device) => device.perfBench)
  @JoinColumn({ name: 'device_id' })
  device: DeviceFingerPrint;
}
