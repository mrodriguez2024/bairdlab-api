import { Deployment } from '../../entities';

export interface DeploymentRepositoryPort {
  findAll(): Promise<Deployment[]>;
}
