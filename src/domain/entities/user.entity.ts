import { UserRole } from '../value-objects';

export class User {
  constructor(
    public readonly id: string,
    public readonly username: string,
    public readonly displayName: string,
    public readonly role: UserRole,
    public readonly salt: string,
    public readonly passwordHash: string,
    public readonly createdAt: Date = new Date(),
  ) {}
}
