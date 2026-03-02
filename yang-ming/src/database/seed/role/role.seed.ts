import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Seeder } from 'nestjs-seeder';
import { LogService } from 'src/app/logger/service/log/log.service';
import { Role } from 'src/database/entities/role/role.entity';
import { UserRoles } from 'src/libs/types';
import { Repository } from 'typeorm';

@Injectable()
export class RoleSeeder implements Seeder {
  constructor(
    @InjectRepository(Role) private readonly roleRepository: Repository<Role>,
    private readonly loggerService: LogService,
  ) {}

  async seed(): Promise<void> {
    try {
      const userRoles = Object.values(UserRoles);
      for (const role of userRoles) {
        const existRole = await this.roleRepository.findOne({ where: { value: role } });
        if (!existRole) {
          await this.roleRepository.save({ value: role });
        }
      }
    } catch (error) {
      this.loggerService.error(error, null, 'Role seed error');
    }
  }

  async drop(): Promise<void> {}
}
