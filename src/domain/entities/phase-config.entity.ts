export class PhaseConfig {
  constructor(
    public readonly code: string,
    public readonly name: string,
    public readonly subtitle: string,
    public readonly targetCompletion: Date,
    public readonly objective: string,
    public readonly readinessDefinition: string,
  ) {}
}
