import { Inject, Injectable } from '@nestjs/common';
import type { TrackRepositoryPort } from '../../../domain/ports/repositories/track.repository.port';
import type { PhaseConfigRepositoryPort } from '../../../domain/ports/repositories/phase-config.repository.port';
import type { ModelRepositoryPort } from '../../../domain/ports/repositories/model.repository.port';
import type { WorkProductRepositoryPort } from '../../../domain/ports/repositories/work-product.repository.port';
import type { DeploymentRepositoryPort } from '../../../domain/ports/repositories/deployment.repository.port';
import type { AnnouncementRepositoryPort } from '../../../domain/ports/repositories/announcement.repository.port';
import { ReadinessCalculator } from '../../../domain/services/readiness-calculator.service';

@Injectable()
export class GetLabStateUseCase {
  constructor(
    @Inject('TrackRepositoryPort') private trackRepo: TrackRepositoryPort,
    @Inject('PhaseConfigRepositoryPort') private phaseRepo: PhaseConfigRepositoryPort,
    @Inject('ModelRepositoryPort') private modelRepo: ModelRepositoryPort,
    @Inject('WorkProductRepositoryPort') private wpRepo: WorkProductRepositoryPort,
    @Inject('DeploymentRepositoryPort') private deployRepo: DeploymentRepositoryPort,
    @Inject('AnnouncementRepositoryPort') private announceRepo: AnnouncementRepositoryPort,
  ) {}

  async execute() {
    const [phase, tracks, models, workProducts, deployments, announcements] = await Promise.all([
      this.phaseRepo.findByCode('P1'),
      this.trackRepo.findAllWithTasks(),
      this.modelRepo.findAll(),
      this.wpRepo.findAll(),
      this.deployRepo.findAll(),
      this.announceRepo.findAll(),
    ]);

    const processedTracks = tracks.map((track) => {
      const progress = ReadinessCalculator.calculateTrackProgress(track.tasks);
      const counts = ReadinessCalculator.deriveTaskCounts(track.tasks);
      return { ...track, progress, counts };
    });

    const overallProgress = ReadinessCalculator.calculateOverallProgress(
      processedTracks.map((t) => t.progress),
    );

    const allTasks = tracks.flatMap((t) => t.tasks);
    const completedTasks = allTasks.filter((t) => t.status === 'Completed').length;
    const inProgressTasks = allTasks.filter((t) => t.status === 'In Progress').length;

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
}
