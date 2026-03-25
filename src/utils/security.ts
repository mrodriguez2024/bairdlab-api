import * as crypto from 'node:crypto';

export function hashPassword(password: string, salt: string): string {
  return crypto.scryptSync(password, salt, 64).toString('hex');
}

export function verifyPassword(
  password: string,
  salt: string,
  expectedHash: string,
): boolean {
  const computed = Buffer.from(hashPassword(password, salt), 'hex');
  const stored = Buffer.from(expectedHash, 'hex');

  if (computed.length !== stored.length) {
    return false;
  }

  return crypto.timingSafeEqual(computed, stored);
}

export function randomToken(size = 32): string {
  return crypto.randomBytes(size).toString('hex');
}
