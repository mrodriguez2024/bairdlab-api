import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { User } from './entities/user.entity';
import { PhaseConfig } from './entities/phase-config.entity';
import { Track } from './entities/track.entity';
import { Task } from './entities/task.entity';
import { BairdModel } from './entities/baird-model.entity';
import { WorkProduct } from './entities/work-product.entity';
import { Deployment } from './entities/deployment.entity';
import { Announcement } from './entities/announcement.entity';
import { AuthModule } from './auth/auth.module';
import { LabModule } from './lab/lab.module';
import { SeedModule } from './seed/seed.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        type: 'postgres',
        host: configService.get<string>('DB_HOST'),
        port: configService.get<number>('DB_PORT'),
        username: configService.get<string>('DB_USERNAME'),
        password: configService.get<string>('DB_PASSWORD'),
        database: configService.get<string>('DB_NAME'),
        entities: [
          User,
          PhaseConfig,
          Track,
          Task,
          BairdModel,
          WorkProduct,
          Deployment,
          Announcement,
        ],
        synchronize: true, // Set to false in production
      }),
    }),
    AuthModule,
    LabModule,
    SeedModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
