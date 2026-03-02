import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Seeder } from 'nestjs-seeder';
import { Repository } from 'typeorm';
import { ConfigService } from '@nestjs/config';
import { User } from 'src/database/entities';
import { AppConfig } from 'src/libs/types/app.config.type';
import { ConsoleLoggerService } from 'src/app/logger/service/console-logger/console.logger.service';

@Injectable()
export class UserSeeder implements Seeder {
  private readonly appLogin: string;
  private readonly appPassword: string;

  constructor(
    @InjectRepository(User) private readonly userRepository: Repository<User>,
    private readonly configService: ConfigService<AppConfig>,
    private readonly loggerService: ConsoleLoggerService,
  ) {
    this.appLogin = this.configService.get('appAuth').user;
    this.appPassword = this.configService.get('appAuth').password;
  }

  async seed(): Promise<void> {
    try {
      const user = await this.userRepository.findOne({
        where: { username: this.appLogin },
      });

      const credentials = {
        username: this.appLogin,
        password: this.appPassword,
      };

      let userInstance = null;

      if (!user) {
        userInstance = await this.userRepository.create(credentials);
      } else {
        userInstance = await this.userRepository.create({ id: user.id, ...credentials });
      }

      await this.userRepository.save(userInstance);
    } catch (error) {
      this.loggerService.error(error, `${UserSeeder.name}|${this.seed.name}`, `User seeder error`);
    }
  }

  async drop(): Promise<void> {
    try {
      await this.userRepository.delete({ username: this.appLogin });
    } catch (error) {
      this.loggerService.error(error, `${UserSeeder.name}|${this.drop.name}`, `User seeder error`);
    }
  }
}
