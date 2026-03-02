import { Entity, Column, OneToOne, JoinColumn } from 'typeorm';
import { EntityInit } from '../../entity-init/entity.init';
import { DeviceFingerPrint } from '../device/device.entity';

@Entity('device_sensor_status')
export class DeviceSensorStatus extends EntityInit {
  @Column({ nullable: false, name: 'type_gravity', type: 'boolean' })
  typeGravity: boolean;

  @Column({ nullable: false, name: 'type_accelerometer', type: 'boolean' })
  typeAccelerometer: boolean;

  @Column({ nullable: false, name: 'type_magnetic_field', type: 'boolean' })
  typeMagneticField: boolean;

  @Column({ nullable: false, name: 'type_gyroscope', type: 'boolean' })
  typeGyroscope: boolean;

  @OneToOne(() => DeviceFingerPrint, (device) => device.sensorStatus)
  @JoinColumn({ name: 'device_id' })
  device: DeviceFingerPrint;
}
