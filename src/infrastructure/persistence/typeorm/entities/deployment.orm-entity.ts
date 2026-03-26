import { Entity, Column, PrimaryColumn } from 'typeorm';

@Entity('deployments')
export class DeploymentOrmEntity {
  @PrimaryColumn({ length: 64 })
    id: string;

  @Column({ length: 255 })
    title: string;

  @Column({ length: 64 })
    category: string;

  @Column({ length: 64 })
    status: string;

  @Column({ length: 255 })
    endpoint: string;

  @Column({ type: 'text' })
    summary: string;

  @Column({ default: 0 })
    sort_order: number;
}
