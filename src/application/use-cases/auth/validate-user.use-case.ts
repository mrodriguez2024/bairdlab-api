import { Inject, Injectable } from '@nestjs/common';
import { LoginResponseDto } from '../../dtos';
import type { UserRepositoryPort } from '../../../domain/ports/repositories/user.repository.port';
import type { PasswordHasherPort } from '../../../domain/ports/services/password-hasher.port';

@Injectable()
export class ValidateUserUseCase {
  constructor(
    @Inject('UserRepositoryPort') private userRepo: UserRepositoryPort,
    @Inject('PasswordHasherPort') private hasher: PasswordHasherPort,
  ) {}

  async execute(username: string, password: string): Promise<LoginResponseDto | null> {
    const user = await this.userRepo.findByUsername(username.toLowerCase());

    if (!user || !this.hasher.verify(password, user.salt, user.passwordHash)) {
      return null;
    }

    return {
      id: user.id,
      username: user.username,
      displayName: user.displayName,
      role: user.role,
    };
  }
}
