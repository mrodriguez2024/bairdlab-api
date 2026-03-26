import { Task } from './task.entity';

export class Track {
  constructor(
    public readonly id: string,
    public readonly name: string,
    public readonly accent: string,
    public readonly purpose: string,
    public readonly currentMilestone: string,
    public readonly targetCompletion: Date,
    public tasks: Task[] = [],
  ) {}
}
