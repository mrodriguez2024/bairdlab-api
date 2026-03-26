import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { WorkProduct, Deployment, Announcement } from '../../../../domain/entities';
import type { WorkProductRepositoryPort } from '../../../../domain/ports/repositories/work-product.repository.port';
import type { DeploymentRepositoryPort } from '../../../../domain/ports/repositories/deployment.repository.port';
import type { AnnouncementRepositoryPort } from '../../../../domain/ports/repositories/announcement.repository.port';
import { WorkProductOrmEntity } from '../entities/work-product.orm-entity';
import { DeploymentOrmEntity } from '../entities/deployment.orm-entity';
import { AnnouncementOrmEntity } from '../entities/announcement.orm-entity';
import {
  WorkProductMapper, DeploymentMapper, AnnouncementMapper,
} from '../mappers/simple-mappers';

@Injectable()
export class WorkProductTypeOrmRepository implements WorkProductRepositoryPort {
  constructor(
    @InjectRepository(WorkProductOrmEntity) private repo: Repository<WorkProductOrmEntity>,
  ) {}

  async findAll(): Promise<WorkProduct[]> {
    const entities = await this.repo.find({ order: { sort_order: 'ASC' } });
    return entities.map(WorkProductMapper.toDomain);
  }
}

@Injectable()
export class DeploymentTypeOrmRepository implements DeploymentRepositoryPort {
  constructor(
    @InjectRepository(DeploymentOrmEntity) private repo: Repository<DeploymentOrmEntity>,
  ) {}

  async findAll(): Promise<Deployment[]> {
    const entities = await this.repo.find({ order: { sort_order: 'ASC' } });
    return entities.map(DeploymentMapper.toDomain);
  }
}

@Injectable()
export class AnnouncementTypeOrmRepository implements AnnouncementRepositoryPort {
  constructor(
    @InjectRepository(AnnouncementOrmEntity) private repo: Repository<AnnouncementOrmEntity>,
  ) {}

  async findAll(): Promise<Announcement[]> {
    const entities = await this.repo.find({ order: { sort_order: 'ASC' } });
    return entities.map(AnnouncementMapper.toDomain);
  }
}
