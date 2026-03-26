import { User as UserDomain } from '../../../../domain/entities';
import { UserRole } from '../../../../domain/value-objects';
import { UserOrmEntity } from '../entities/user.orm-entity';

export class UserMapper {
  static toDomain(orm: UserOrmEntity): UserDomain {
    return new UserDomain(
      orm.id,
      orm.username,
      orm.display_name,
      orm.role as UserRole,
      orm.salt,
      orm.password_hash,
      orm.created_at,
    );
  }
}
