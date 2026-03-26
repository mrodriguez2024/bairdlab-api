export interface PasswordHasherPort {
  verify(password: string, salt: string, hash: string): boolean;
}
