import { Entity, Column, PrimaryColumn } from 'typeorm';

@Entity('phase_config')
export class PhaseConfigOrmEntity {
  @PrimaryColumn({ length: 64 })
    code: string;

  @Column({ length: 255 })
    name: string;

  @Column({ length: 255 })
    subtitle: string;

  @Column({ type: 'date' })
    target_completion: Date;

  @Column({ type: 'text' })
    objective: string;

  @Column({ type: 'text' })
    readiness_definition: string;
}
