import { Entity, Column, PrimaryColumn } from 'typeorm';

@Entity('work_products')
export class WorkProductOrmEntity {
  @PrimaryColumn({ length: 64 })
    id: string;

  @Column({ length: 255 })
    title: string;

  @Column({ length: 64 })
    type: string;

  @Column({ length: 255 })
    href: string;

  @Column({ type: 'text' })
    summary: string;

  @Column({ type: 'date' })
    updated_at: Date;

  @Column({ default: 0 })
    sort_order: number;
}
