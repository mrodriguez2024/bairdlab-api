import { TaskStatus } from '../value-objects';

export class Task {
  constructor(
    public readonly id: string,
    public readonly trackId: string,
    public readonly title: string,
    public readonly owner: string,
    public readonly description: string,
    public readonly status: TaskStatus,
    public readonly dateStarted: Date | null,
    public readonly dateCompleted: Date | null,
    public readonly updatedBy: string | null = null,
    public readonly updatedAt: Date = new Date(),
  ) {}
}
