import { Task } from '../../entities';

export interface TaskRepositoryPort {
  findByTrackId(trackId: string): Promise<Task[]>;
}
