import {
  Entity,
  Column,
  Index,
  AfterLoad,
  BeforeInsert,
  BeforeUpdate,
  CreateDateColumn,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import appConfig from 'src/config/app/app.config';
import crypto from 'crypto';

@Entity('proxy')
@Index(['port', 'host'], { unique: true })
export class Proxy {
  @PrimaryGeneratedColumn()
  id: number;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @Column({ nullable: false, type: 'varchar' })
  port: string;

  @Column({ nullable: false, type: 'varchar' })
  host: string;

  @Column({ nullable: false, type: 'varchar' })
  login: string;

  @Column({ nullable: false, type: 'varchar' })
  password: string;

  @Column({ nullable: false, default: true, type: 'boolean', name: 'is_active' })
  isActive: boolean;

  @BeforeInsert()
  @BeforeUpdate()
  encryptPassword() {
    const iv = crypto.randomBytes(appConfig().crypto.vector);
    const cipher = crypto.createCipheriv('aes-256-cbc', appConfig().crypto.secretKey, iv);
    let encrypted = cipher.update(this.password, 'utf8', 'base64');
    encrypted += cipher.final('base64');
    this.password = Buffer.from(`${iv.toString('base64')}:${encrypted}`).toString('base64');
  }

  @AfterLoad()
  decryptPassword() {
    const [ivStr, encrypted] = Buffer.from(this.password, 'base64').toString('utf-8').split(':');
    const iv = Buffer.from(ivStr, 'base64');
    const decipher = crypto.createDecipheriv('aes-256-cbc', appConfig().crypto.secretKey, iv);
    let decrypted = decipher.update(encrypted, 'base64', 'utf8');
    decrypted += decipher.final('utf8');
    this.password = decrypted;
  }
}
