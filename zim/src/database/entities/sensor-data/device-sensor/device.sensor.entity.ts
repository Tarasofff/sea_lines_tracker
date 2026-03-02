import { Entity, Column, JoinColumn, ManyToOne } from 'typeorm';
import { EntityInit } from '../../entity-init/entity.init';
import { DeviceFingerPrint } from '../device/device.entity';

@Entity('device_sensor')
export class DeviceSensor extends EntityInit {
  @Column({ nullable: false, type: 'double precision' })
  delay: number;

  @Column({ nullable: false, type: 'double precision' })
  accuracy: number;

  @Column({ nullable: false, type: 'double precision' })
  type: number;

  @Column({ nullable: false, type: 'double precision' })
  x: number;

  @Column({ nullable: false, type: 'double precision' })
  y: number;

  @Column({ nullable: false, type: 'double precision' })
  z: number;

  @ManyToOne(() => DeviceFingerPrint, (device) => device.sensor)
  @JoinColumn({ name: 'device_id' })
  device: DeviceFingerPrint;
}
