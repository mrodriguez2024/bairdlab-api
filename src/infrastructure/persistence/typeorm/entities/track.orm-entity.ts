import { Entity, Column, PrimaryColumn, OneToMany } from 'typeorm';
import { TaskOrmEntity } from './task.orm-entity';

@Entity('tracks')
export class TrackOrmEntity {
  @PrimaryColumn({ length: 64 })
    id: string;

  @Column({ length: 128 })
    name: string;

  @Column({ length: 32 })
    accent: string;

  @Column({ type: 'text' })
    purpose: string;

  @Column({ length: 255 })
    current_milestone: string;

  @Column({ type: 'date' })
    target_completion: Date;

  @Column({ default: 0 })
    sort_order: number;

  @OneToMany(() => TaskOrmEntity, (task) => task.track)
    tasks: TaskOrmEntity[];
}
