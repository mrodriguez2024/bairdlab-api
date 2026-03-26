import { WorkProduct } from '../../entities';

export interface WorkProductRepositoryPort {
  findAll(): Promise<WorkProduct[]>;
}
