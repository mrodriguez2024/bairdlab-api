import { Announcement } from '../../entities';

export interface AnnouncementRepositoryPort {
  findAll(): Promise<Announcement[]>;
}
