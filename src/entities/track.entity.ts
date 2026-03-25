import { Entity, Column, PrimaryColumn, OneToMany } from 'typeorm';
import { Task } from './task.entity';

@Entity('tracks')
export class Track {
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

  @OneToMany(() => Task, (task) => task.track)
  tasks: Task[];
}
