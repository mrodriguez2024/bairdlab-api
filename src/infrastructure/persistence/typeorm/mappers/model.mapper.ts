import { BairdModel as ModelDomain } from '../../../../domain/entities';
import { ModelOrmEntity } from '../entities/model.orm-entity';

export class ModelMapper {
  static toDomain(orm: ModelOrmEntity): ModelDomain {
    return new ModelDomain(
      orm.id, orm.name, orm.subtitle, orm.status,
      orm.owner, orm.next_gate, orm.last_updated,
    );
  }
}
