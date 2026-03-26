import { Injectable } from '@nestjs/common';
import * as crypto from 'node:crypto';
import { PasswordHasherPort } from '../../domain/ports/services';

@Injectable()
export class ScryptPasswordHasher implements PasswordHasherPort {
  verify(password: string, salt: string, expectedHash: string): boolean {
    const computed = Buffer.from(
      crypto.scryptSync(password, salt, 64).toString('hex'),
      'hex',
    );
    const stored = Buffer.from(expectedHash, 'hex');

    if (computed.length !== stored.length) {
      return false;
    }

    return crypto.timingSafeEqual(computed, stored);
  }
}
