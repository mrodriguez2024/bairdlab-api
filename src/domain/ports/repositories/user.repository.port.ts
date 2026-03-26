import { User } from '../../entities';

export interface UserRepositoryPort {
  findById(id: string): Promise<User | null>;
  findByUsername(username: string): Promise<User | null>;
  count(): Promise<number>;
}
