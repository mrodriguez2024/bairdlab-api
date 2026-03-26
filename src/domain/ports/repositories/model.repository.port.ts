import { BairdModel } from '../../entities';

export interface ModelRepositoryPort {
  findAll(): Promise<BairdModel[]>;
  findByIds(ids: string[]): Promise<BairdModel[]>;
}
