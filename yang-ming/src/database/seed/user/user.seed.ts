import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Seeder } from 'nestjs-seeder';
import { Repository } from 'typeorm';
import { ConfigService } from '@nestjs/config';
import { Role, User } from 'src/database/entities';
import { AppConfig } from 'src/libs/types/app.config.type';
import { UserRoles } from 'src/libs/types';
import { LogService } from 'src/app/logger/service/log/log.service';

@Injectable()
export class UserSeeder implements Seeder {
  private readonly appLogin: string;
  private readonly appPassword: string;

  constructor(
    @InjectRepository(User) private readonly userRepository: Repository<User>,
    @InjectRepository(Role) private readonly roleRepository: Repository<Role>,
    private readonly configService: ConfigService<AppConfig>,
    private readonly loggerService: LogService,
  ) {
    this.appLogin = this.configService.get('appAuth').user;
    this.appPassword = this.configService.get('appAuth').password;
  }

  async seed(): Promise<void> {
    try {
      const user = await this.userRepository.findOne({
        where: { username: this.appLogin, role: { value: UserRoles.APP } },
        relations: { role: true },
      });

      const credentials = {
        username: this.appLogin,
        password: this.appPassword,
      };

      let userInstance = null;

      if (!user) {
        const role = await this.roleRepository.findOne({ where: { value: UserRoles.APP } });
        userInstance = await this.userRepository.create({ ...credentials, role });
      } else {
        userInstance = await this.userRepository.create({ id: user.id, ...credentials });
      }

      await this.userRepository.save(userInstance);
    } catch (error) {
      this.loggerService.error(error, null, `User seeder error`);
    }
  }

  async drop(): Promise<void> {
    try {
      await this.userRepository.delete({ username: this.appLogin });
    } catch (error) {
      this.loggerService.error(error, null, `User seeder error`);
    }
  }
}
