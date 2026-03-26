import { Injectable, OnApplicationBootstrap, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as fs from 'node:fs';
import * as path from 'node:path';
import { UserOrmEntity } from '../typeorm/entities/user.orm-entity';
import { TrackOrmEntity } from '../typeorm/entities/track.orm-entity';
import { TaskOrmEntity } from '../typeorm/entities/task.orm-entity';
import { PhaseConfigOrmEntity } from '../typeorm/entities/phase-config.orm-entity';
import { ModelOrmEntity } from '../typeorm/entities/model.orm-entity';
import { WorkProductOrmEntity } from '../typeorm/entities/work-product.orm-entity';
import { DeploymentOrmEntity } from '../typeorm/entities/deployment.orm-entity';
import { AnnouncementOrmEntity } from '../typeorm/entities/announcement.orm-entity';

function readJsonFile(filePath: string) {
  let content = fs.readFileSync(filePath, 'utf-8');
  if (content.charCodeAt(0) === 0xfeff) {
    content = content.slice(1);
  }
  return JSON.parse(content);
}

@Injectable()
export class SeedService implements OnApplicationBootstrap {
  private readonly logger = new Logger(SeedService.name);

  constructor(
    @InjectRepository(UserOrmEntity) private userRepo: Repository<UserOrmEntity>,
    @InjectRepository(TrackOrmEntity) private trackRepo: Repository<TrackOrmEntity>,
    @InjectRepository(TaskOrmEntity) private taskRepo: Repository<TaskOrmEntity>,
    @InjectRepository(PhaseConfigOrmEntity) private phaseRepo: Repository<PhaseConfigOrmEntity>,
    @InjectRepository(ModelOrmEntity) private modelRepo: Repository<ModelOrmEntity>,
    @InjectRepository(WorkProductOrmEntity) private wpRepo: Repository<WorkProductOrmEntity>,
    @InjectRepository(DeploymentOrmEntity) private deployRepo: Repository<DeploymentOrmEntity>,
    @InjectRepository(AnnouncementOrmEntity) private announceRepo: Repository<AnnouncementOrmEntity>,
  ) {}

  async onApplicationBootstrap() {
    const count = await this.userRepo.count();
    if (count === 0) {
      this.logger.log('Database is empty — seeding initial data...');
      await this.seed();
    } else {
      this.logger.log('Database already seeded, skipping.');
    }
  }

  async seed() {
    const dataDir = path.join(process.cwd(), 'data');

    const users = readJsonFile(path.join(dataDir, 'users.json'));
    for (const u of users) {
      await this.userRepo.save({
        id: u.id,
        username: u.username,
        display_name: u.displayName,
        role: u.role,
        salt: u.salt,
        password_hash: u.passwordHash,
      });
    }

    const lab = readJsonFile(path.join(dataDir, 'lab-data.json'));

    await this.phaseRepo.save({
      code: 'P1',
      name: lab.phase.name,
      subtitle: lab.phase.subtitle,
      target_completion: lab.phase.targetCompletion,
      objective: lab.phase.objective,
      readiness_definition: lab.phase.readinessDefinition,
    });

    for (const a of lab.announcements) {
      await this.announceRepo.save({ id: a.id, label: a.label, detail: a.detail });
    }

    for (const m of lab.models) {
      await this.modelRepo.save({
        id: m.id,
        name: m.name,
        subtitle: m.subtitle,
        status: m.status,
        owner: m.owner,
        next_gate: m.nextGate,
        last_updated: m.lastUpdated,
      });
    }

    for (const t of lab.tracks) {
      await this.trackRepo.save({
        id: t.id,
        name: t.name,
        accent: t.accent,
        purpose: t.purpose,
        current_milestone: t.currentMilestone,
        target_completion: t.targetCompletion,
      });

      for (const task of t.tasks) {
        const savedTask = this.taskRepo.create({
          id: task.id,
          track_id: t.id,
          title: task.title,
          owner: task.owner,
          description: task.description,
          status: task.status,
          date_started: task.dateStarted || null,
          date_completed: task.dateCompleted || null,
        });

        if (task.linkedModels?.length) {
          savedTask.models = await this.modelRepo.findByIds(task.linkedModels);
        }

        await this.taskRepo.save(savedTask);
      }
    }

    for (const wp of lab.workProducts) {
      await this.wpRepo.save({
        id: wp.id,
        title: wp.title,
        type: wp.type,
        href: wp.href,
        summary: wp.summary,
        updated_at: wp.updatedAt,
      });
    }

    for (const d of lab.deployments) {
      await this.deployRepo.save({
        id: d.id,
        title: d.title,
        category: d.category,
        status: d.status,
        endpoint: d.endpoint,
        summary: d.summary,
      });
    }

    this.logger.log('Seeding completed successfully.');
  }
}
