import { Entity, Column, PrimaryColumn, CreateDateColumn } from 'typeorm';

@Entity('users')
export class UserOrmEntity {
  @PrimaryColumn({ length: 64 })
    id: string;

  @Column({ length: 64, unique: true })
    username: string;

  @Column({ length: 128 })
    display_name: string;

  @Column({
    type: 'enum',
    enum: ['Admin', 'Dev', 'Viewer'],
  })
    role: 'Admin' | 'Dev' | 'Viewer';

  @Column({ type: 'char', length: 32 })
    salt: string;

  @Column({ type: 'char', length: 128 })
    password_hash: string;

  @CreateDateColumn()
    created_at: Date;
}
