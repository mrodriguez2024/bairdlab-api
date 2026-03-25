import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { LabService } from './lab.service';
import { LabController } from './lab.controller';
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
      Track,
      Task,
      PhaseConfig,
      BairdModel,
      WorkProduct,
      Deployment,
      Announcement,
    ]),
  ],
  providers: [LabService],
  controllers: [LabController],
})
export class LabModule {}
