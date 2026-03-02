import { seeder } from 'nestjs-seeder';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import appConfig from '../../config/app/app.config';
import { Role, Token, User } from '../entities';
import { AppConfig } from 'src/libs/types';
import { RoleSeeder } from './role/role.seed';
import { LoggerModule } from 'src/app/logger/logger.module';
import { UserSeeder } from './user/user.seed';

seeder({
  imports: [
    LoggerModule,
    ConfigModule.forRoot({ isGlobal: true, load: [appConfig] }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: (configService: ConfigService<AppConfig>) => ({
        ...configService.get('database').connection,
        autoLoadEntities: true,
      }),
      inject: [ConfigService],
    }),
    TypeOrmModule.forFeature([User, Role, Token]),
  ],
}).run([RoleSeeder, UserSeeder]);
