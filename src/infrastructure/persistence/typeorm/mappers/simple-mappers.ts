import { PhaseConfig as PhaseDomain } from '../../../../domain/entities';
import { PhaseConfigOrmEntity } from '../entities/phase-config.orm-entity';
import { WorkProduct as WpDomain } from '../../../../domain/entities';
import { WorkProductOrmEntity } from '../entities/work-product.orm-entity';
import { Deployment as DeployDomain } from '../../../../domain/entities';
import { DeploymentOrmEntity } from '../entities/deployment.orm-entity';
import { Announcement as AnnounceDomain } from '../../../../domain/entities';
import { AnnouncementOrmEntity } from '../entities/announcement.orm-entity';

export class PhaseConfigMapper {
  static toDomain(orm: PhaseConfigOrmEntity): PhaseDomain {
    return new PhaseDomain(
      orm.code, orm.name, orm.subtitle,
      orm.target_completion, orm.objective, orm.readiness_definition,
    );
  }
}

export class WorkProductMapper {
  static toDomain(orm: WorkProductOrmEntity): WpDomain {
    return new WpDomain(
      orm.id, orm.title, orm.type, orm.href, orm.summary, orm.updated_at,
    );
  }
}

export class DeploymentMapper {
  static toDomain(orm: DeploymentOrmEntity): DeployDomain {
    return new DeployDomain(
      orm.id, orm.title, orm.category, orm.status, orm.endpoint, orm.summary,
    );
  }
}

export class AnnouncementMapper {
  static toDomain(orm: AnnouncementOrmEntity): AnnounceDomain {
    return new AnnounceDomain(orm.id, orm.label, orm.detail);
  }
}
