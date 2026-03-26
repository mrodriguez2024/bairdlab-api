import { Track } from '../../entities';

export interface TrackRepositoryPort {
  findAll(): Promise<Track[]>;
  findAllWithTasks(): Promise<Track[]>;
  findById(id: string): Promise<Track | null>;
}
