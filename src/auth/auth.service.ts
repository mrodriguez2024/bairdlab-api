import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from '../entities/user.entity';
import { verifyPassword } from '../utils/security';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User)
    private userRepository: Repository<User>,
  ) {}

  async validateUser(username: string, pass: string): Promise<any> {
    const user = await this.userRepository.findOne({
      where: { username: username.toLowerCase() },
    });

    if (user && verifyPassword(pass, user.salt, user.password_hash)) {
      const { password_hash, salt, ...result } = user;
      return result;
    }
    return null;
  }

  async findOne(id: string): Promise<User | null> {
    return this.userRepository.findOne({ where: { id } });
  }

  sanitizeUser(user: User) {
    const { password_hash, salt, ...result } = user;
    return result;
  }
}
