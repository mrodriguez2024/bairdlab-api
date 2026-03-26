import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PhaseConfig } from '../../../../domain/entities';
import type { PhaseConfigRepositoryPort } from '../../../../domain/ports/repositories/phase-config.repository.port';
import { PhaseConfigOrmEntity } from '../entities/phase-config.orm-entity';
import { PhaseConfigMapper } from '../mappers/simple-mappers';

@Injectable()
export class PhaseConfigTypeOrmRepository implements PhaseConfigRepositoryPort {
  constructor(
    @InjectRepository(PhaseConfigOrmEntity) private repo: Repository<PhaseConfigOrmEntity>,
  ) {}

  async findByCode(code: string): Promise<PhaseConfig | null> {
    const entity = await this.repo.findOne({ where: { code } });
    return entity ? PhaseConfigMapper.toDomain(entity) : null;
  }
}
