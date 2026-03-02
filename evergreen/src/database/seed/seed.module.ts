import { seeder } from 'nestjs-seeder';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import appConfig from '../../config/app/app.config';
import { LoggerModule } from 'src/app/logger/logger.module';
import { AuthorizationModule } from 'src/app/authorization/authorization.module';
import { User, UserAgent } from '../entities';
import { UserSeeder } from './user/user.seed';
import { AppConfig } from 'src/libs/types';
import { UserAgentSeeder } from './user-agent/user.agent.seeed';

seeder({
  imports: [
    LoggerModule,
    AuthorizationModule,
    ConfigModule.forRoot({ isGlobal: true, load: [appConfig] }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: (configService: ConfigService<AppConfig>) => ({
        ...configService.get('database').connection,
        autoLoadEntities: true,
      }),
      inject: [ConfigService],
    }),
    TypeOrmModule.forFeature([User, UserAgent]),
  ],
}).run([UserSeeder, UserAgentSeeder]);
