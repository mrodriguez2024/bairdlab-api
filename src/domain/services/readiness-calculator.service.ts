import { Task } from '../entities';
import { TASK_STATUS_WEIGHTS, TaskStatus } from '../value-objects';

export interface TaskCounts {
  'Not Started': number;
  'In Progress': number;
  Completed: number;
}

export class ReadinessCalculator {
  static calculateTrackProgress(tasks: Task[]): number {
    if (tasks.length === 0) return 0;
    const total = tasks.reduce(
      (sum, task) => sum + (TASK_STATUS_WEIGHTS[task.status as TaskStatus] || 0),
      0,
    );
    return Math.round((total / tasks.length) * 100);
  }

  static deriveTaskCounts(tasks: Task[]): TaskCounts {
    return tasks.reduce(
      (counts, task) => {
        const c = counts;
        c[task.status] += 1;
        return c;
      },
      { 'Not Started': 0, 'In Progress': 0, Completed: 0 } as TaskCounts,
    );
  }

  static calculateOverallProgress(trackProgresses: number[]): number {
    if (trackProgresses.length === 0) return 0;
    return Math.round(
      trackProgresses.reduce((sum, p) => sum + p, 0) / trackProgresses.length,
    );
  }
}
