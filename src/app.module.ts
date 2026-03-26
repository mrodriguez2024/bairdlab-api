import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';

// Infrastructure — ORM Entities
import {
  UserOrmEntity, TrackOrmEntity, TaskOrmEntity, ModelOrmEntity,
  PhaseConfigOrmEntity, WorkProductOrmEntity, DeploymentOrmEntity, AnnouncementOrmEntity,
} from './infrastructure/persistence/typeorm/entities';

// Infrastructure — Repository Implementations
import {
  TrackTypeOrmRepository, UserTypeOrmRepository,
  PhaseConfigTypeOrmRepository, ModelTypeOrmRepository,
  WorkProductTypeOrmRepository, DeploymentTypeOrmRepository, AnnouncementTypeOrmRepository,
} from './infrastructure/persistence/typeorm/repositories';

// Infrastructure — Security
import { ScryptPasswordHasher } from './infrastructure/security/scrypt-password-hasher';

// Infrastructure — Seed
import { SeedModule } from './infrastructure/persistence/seed/seed.module';

// Application — Use Cases
import { ValidateUserUseCase } from './application/use-cases/auth/validate-user.use-case';
import { GetLabStateUseCase } from './application/use-cases/lab/get-lab-state.use-case';

// Presentation — Controllers
import { AuthController } from './presentation/auth/auth.controller';
import { LabController } from './presentation/lab/lab.controller';
import { HealthController } from './presentation/health/health.controller';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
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
          UserOrmEntity, TrackOrmEntity, TaskOrmEntity, ModelOrmEntity,
          PhaseConfigOrmEntity, WorkProductOrmEntity, DeploymentOrmEntity, AnnouncementOrmEntity,
        ],
        synchronize: true,
      }),
    }),
    TypeOrmModule.forFeature([
      UserOrmEntity, TrackOrmEntity, TaskOrmEntity, ModelOrmEntity,
      PhaseConfigOrmEntity, WorkProductOrmEntity, DeploymentOrmEntity, AnnouncementOrmEntity,
    ]),
    SeedModule,
  ],
  controllers: [AuthController, LabController, HealthController],
  providers: [
    // Port → Adapter bindings
    { provide: 'TrackRepositoryPort', useClass: TrackTypeOrmRepository },
    { provide: 'UserRepositoryPort', useClass: UserTypeOrmRepository },
    { provide: 'PhaseConfigRepositoryPort', useClass: PhaseConfigTypeOrmRepository },
    { provide: 'ModelRepositoryPort', useClass: ModelTypeOrmRepository },
    { provide: 'WorkProductRepositoryPort', useClass: WorkProductTypeOrmRepository },
    { provide: 'DeploymentRepositoryPort', useClass: DeploymentTypeOrmRepository },
    { provide: 'AnnouncementRepositoryPort', useClass: AnnouncementTypeOrmRepository },
    { provide: 'PasswordHasherPort', useClass: ScryptPasswordHasher },

    // Use Cases
    ValidateUserUseCase,
    GetLabStateUseCase,
  ],
})
export class AppModule {}
