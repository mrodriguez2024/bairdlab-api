import { Track as TrackDomain } from '../../../../domain/entities';
import { TrackOrmEntity } from '../entities/track.orm-entity';
import { TaskMapper } from './task.mapper';

export class TrackMapper {
  static toDomain(orm: TrackOrmEntity): TrackDomain {
    return new TrackDomain(
      orm.id,
      orm.name,
      orm.accent,
      orm.purpose,
      orm.current_milestone,
      orm.target_completion,
      orm.tasks?.map(TaskMapper.toDomain) ?? [],
    );
  }
}
