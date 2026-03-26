import { Entity, Column, PrimaryColumn } from 'typeorm';

@Entity('announcements')
export class AnnouncementOrmEntity {
  @PrimaryColumn({ length: 64 })
    id: string;

  @Column({ length: 128 })
    label: string;

  @Column({ type: 'text' })
    detail: string;

  @Column({ default: 0 })
    sort_order: number;
}
