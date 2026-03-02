import { Entity, Column, JoinColumn, OneToOne } from 'typeorm';
import { EntityInit } from '../../entity-init/entity.init';
import { DeviceFingerPrint } from '../device/device.entity';

@Entity('device_screen')
export class DeviceScreen extends EntityInit {
  @Column({ nullable: true, name: 'height_pixels', type: 'double precision' })
  heightPixels: number;

  @Column({ nullable: true, name: 'width_pixels', type: 'double precision' })
  widthPixels: number;

  @Column({ nullable: true, type: 'double precision' })
  density: number;

  @Column({ nullable: true, type: 'double precision' })
  xdpi: number;

  @Column({ nullable: true, type: 'double precision' })
  ydpi: number;

  @Column({ nullable: true, name: 'density_dpi', type: 'double precision' })
  densityDpi: number;

  @Column({ nullable: true, name: 'scaled_density', type: 'double precision' })
  scaledDensity: number;

  @OneToOne(() => DeviceFingerPrint, (device) => device.screen)
  @JoinColumn({ name: 'device_id' })
  device: DeviceFingerPrint;
}
