import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SeedService } from './seed.service';
import { User } from '../entities/user.entity';
import { Track } from '../entities/track.entity';
import { Task } from '../entities/task.entity';
import { PhaseConfig } from '../entities/phase-config.entity';
import { BairdModel } from '../entities/baird-model.entity';
import { WorkProduct } from '../entities/work-product.entity';
import { Deployment } from '../entities/deployment.entity';
import { Announcement } from '../entities/announcement.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      User,
      Track,
      Task,
      PhaseConfig,
      BairdModel,
      WorkProduct,
      Deployment,
      Announcement,
    ]),
  ],
  providers: [SeedService],
  exports: [SeedService],
})
export class SeedModule {}
