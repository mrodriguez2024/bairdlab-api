import { Entity, Column, PrimaryColumn, ManyToMany, CreateDateColumn } from 'typeorm';
import { Task } from './task.entity';

@Entity('models')
export class BairdModel {
  @PrimaryColumn({ length: 64 })
  id: string;

  @Column({ length: 64 })
  name: string;

  @Column({ length: 128 })
  subtitle: string;

  @Column({
    type: 'enum',
    enum: ['Not Started', 'In Development', 'Testing', 'Running Workflows'],
  })
  status: 'Not Started' | 'In Development' | 'Testing' | 'Running Workflows';

  @Column({ length: 128 })
  owner: string;

  @Column({ type: 'text' })
  next_gate: string;

  @CreateDateColumn()
  last_updated: Date;

  @Column({ default: 0 })
  sort_order: number;

  @ManyToMany(() => Task, (task) => task.models)
  tasks: Task[];
}
