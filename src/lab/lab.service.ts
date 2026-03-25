import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Track } from '../entities/track.entity';
import { Task } from '../entities/task.entity';
import { PhaseConfig } from '../entities/phase-config.entity';
import { BairdModel } from '../entities/baird-model.entity';
import { WorkProduct } from '../entities/work-product.entity';
import { Deployment } from '../entities/deployment.entity';
import { Announcement } from '../entities/announcement.entity';

const TASK_STATUS_WEIGHTS = {
  'Not Started': 0,
  'In Progress': 0.5,
  Completed: 1,
};

@Injectable()
export class LabService {
  constructor(
    @InjectRepository(Track)
    private trackRepository: Repository<Track>,
    @InjectRepository(Task)
    private taskRepository: Repository<Task>,
    @InjectRepository(PhaseConfig)
    private phaseConfigRepository: Repository<PhaseConfig>,
    @InjectRepository(BairdModel)
    private modelRepository: Repository<BairdModel>,
    @InjectRepository(WorkProduct)
    private workProductRepository: Repository<WorkProduct>,
    @InjectRepository(Deployment)
    private deploymentRepository: Repository<Deployment>,
    @InjectRepository(Announcement)
    private announcementRepository: Repository<Announcement>,
  ) {}

  async getLabState() {
    const [phase, tracks, models, workProducts, deployments, announcements] =
      await Promise.all([
        this.phaseConfigRepository.findOne({ where: { code: 'P1' } }),
        this.trackRepository.find({
          relations: ['tasks'],
          order: { sort_order: 'ASC' },
        }),
        this.modelRepository.find({ order: { sort_order: 'ASC' } }),
        this.workProductRepository.find({ order: { sort_order: 'ASC' } }),
        this.deploymentRepository.find({ order: { sort_order: 'ASC' } }),
        this.announcementRepository.find({ order: { sort_order: 'ASC' } }),
      ]);

    const processedTracks = tracks.map((track) => {
      const progress = this.calculateTrackProgress(track.tasks);
      const counts = this.deriveTaskCounts(track.tasks);
      return { ...track, progress, counts };
    });

    const overallProgress =
      processedTracks.length > 0
        ? Math.round(
            processedTracks.reduce((sum, t) => sum + t.progress, 0) /
              processedTracks.length,
          )
        : 0;

    const allTasks = tracks.flatMap((t) => t.tasks);
    const completedTasks = allTasks.filter(
      (t) => t.status === 'Completed',
    ).length;
    const inProgressTasks = allTasks.filter(
      (t) => t.status === 'In Progress',
    ).length;

    return {
      phase: { ...phase, overallProgress },
      tracks: processedTracks,
      models,
      workProducts,
      deployments,
      announcements,
      summary: {
        totalTracks: tracks.length,
        totalTasks: allTasks.length,
        completedTasks,
        inProgressTasks,
        totalWorkProducts: workProducts.length,
      },
    };
  }

  private calculateTrackProgress(tasks: Task[]): number {
    if (tasks.length === 0) return 0;
    const total = tasks.reduce(
      (sum, task) => sum + (TASK_STATUS_WEIGHTS[task.status] || 0),
      0,
    );
    return Math.round((total / tasks.length) * 100);
  }

  private deriveTaskCounts(tasks: Task[]) {
    return tasks.reduce(
      (counts, task) => {
        counts[task.status] += 1;
        return counts;
      },
      { 'Not Started': 0, 'In Progress': 0, Completed: 0 },
    );
  }
}
