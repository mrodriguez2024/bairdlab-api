import { PhaseConfig } from '../../entities';

export interface PhaseConfigRepositoryPort {
  findByCode(code: string): Promise<PhaseConfig | null>;
}
