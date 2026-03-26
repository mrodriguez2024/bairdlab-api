import { Task as TaskDomain } from '../../../../domain/entities';
import { TaskStatus } from '../../../../domain/value-objects';
import { TaskOrmEntity } from '../entities/task.orm-entity';

export class TaskMapper {
  static toDomain(orm: TaskOrmEntity): TaskDomain {
    return new TaskDomain(
      orm.id,
      orm.track_id,
      orm.title,
      orm.owner,
      orm.description,
      orm.status as TaskStatus,
      orm.date_started,
      orm.date_completed,
      orm.updated_by,
      orm.updated_at,
    );
  }
}
