import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { BairdModel } from '../../../../domain/entities';
import type { ModelRepositoryPort } from '../../../../domain/ports/repositories/model.repository.port';
import { ModelOrmEntity } from '../entities/model.orm-entity';
import { ModelMapper } from '../mappers/model.mapper';

@Injectable()
export class ModelTypeOrmRepository implements ModelRepositoryPort {
  constructor(
    @InjectRepository(ModelOrmEntity) private repo: Repository<ModelOrmEntity>,
  ) {}

  async findAll(): Promise<BairdModel[]> {
    const entities = await this.repo.find({ order: { sort_order: 'ASC' } });
    return entities.map(ModelMapper.toDomain);
  }

  async findByIds(ids: string[]): Promise<BairdModel[]> {
    const entities = await this.repo.findByIds(ids);
    return entities.map(ModelMapper.toDomain);
  }
}
