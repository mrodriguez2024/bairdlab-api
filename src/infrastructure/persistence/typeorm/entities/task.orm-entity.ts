import {
  Entity, Column, PrimaryColumn, ManyToOne, JoinColumn, ManyToMany, JoinTable, UpdateDateColumn,
} from 'typeorm';
import { TrackOrmEntity } from './track.orm-entity';
import { ModelOrmEntity } from './model.orm-entity';

@Entity('tasks')
export class TaskOrmEntity {
  @PrimaryColumn({ length: 64 })
    id: string;

  @Column({ length: 64 })
    track_id: string;

  @Column({ length: 255 })
    title: string;

  @Column({ length: 128 })
    owner: string;

  @Column({ type: 'text' })
    description: string;

  @Column({
    type: 'enum',
    enum: ['Not Started', 'In Progress', 'Completed'],
  })
    status: 'Not Started' | 'In Progress' | 'Completed';

  @Column({ type: 'date', nullable: true })
    date_started: Date;

  @Column({ type: 'date', nullable: true })
    date_completed: Date;

  @Column({ default: 0 })
    sort_order: number;

  @Column({ length: 64, nullable: true })
    updated_by: string;

  @UpdateDateColumn()
    updated_at: Date;

  @ManyToOne(() => TrackOrmEntity, (track) => track.tasks)
  @JoinColumn({ name: 'track_id' })
    track: TrackOrmEntity;

  @ManyToMany(() => ModelOrmEntity, (model) => model.tasks)
  @JoinTable({
    name: 'task_models',
    joinColumn: { name: 'task_id', referencedColumnName: 'id' },
    inverseJoinColumn: { name: 'model_id', referencedColumnName: 'id' },
  })
    models: ModelOrmEntity[];
}
