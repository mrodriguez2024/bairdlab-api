import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UserOrmEntity } from '../typeorm/entities/user.orm-entity';
import { TrackOrmEntity } from '../typeorm/entities/track.orm-entity';
import { TaskOrmEntity } from '../typeorm/entities/task.orm-entity';
import { ModelOrmEntity } from '../typeorm/entities/model.orm-entity';
import { PhaseConfigOrmEntity } from '../typeorm/entities/phase-config.orm-entity';
import { WorkProductOrmEntity } from '../typeorm/entities/work-product.orm-entity';
import { DeploymentOrmEntity } from '../typeorm/entities/deployment.orm-entity';
import { AnnouncementOrmEntity } from '../typeorm/entities/announcement.orm-entity';
import { SeedService } from './seed.service';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      UserOrmEntity, TrackOrmEntity, TaskOrmEntity, ModelOrmEntity,
      PhaseConfigOrmEntity, WorkProductOrmEntity, DeploymentOrmEntity, AnnouncementOrmEntity,
    ]),
  ],
  providers: [SeedService],
})
export class SeedModule {}
