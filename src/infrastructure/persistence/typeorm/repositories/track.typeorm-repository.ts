import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Track } from '../../../../domain/entities';
import type { TrackRepositoryPort } from '../../../../domain/ports/repositories/track.repository.port';
import { TrackOrmEntity } from '../entities/track.orm-entity';
import { TrackMapper } from '../mappers/track.mapper';

@Injectable()
export class TrackTypeOrmRepository implements TrackRepositoryPort {
  constructor(
    @InjectRepository(TrackOrmEntity) private repo: Repository<TrackOrmEntity>,
  ) {}

  async findAll(): Promise<Track[]> {
    const entities = await this.repo.find({ order: { sort_order: 'ASC' } });
    return entities.map(TrackMapper.toDomain);
  }

  async findAllWithTasks(): Promise<Track[]> {
    const entities = await this.repo.find({
      relations: ['tasks'],
      order: { sort_order: 'ASC' },
    });
    return entities.map(TrackMapper.toDomain);
  }

  async findById(id: string): Promise<Track | null> {
    const entity = await this.repo.findOne({ where: { id }, relations: ['tasks'] });
    return entity ? TrackMapper.toDomain(entity) : null;
  }
}
