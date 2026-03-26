export enum TaskStatus {
  NOT_STARTED = 'Not Started',
  IN_PROGRESS = 'In Progress',
  COMPLETED = 'Completed',
}

export const TASK_STATUS_WEIGHTS: Record<TaskStatus, number> = {
  [TaskStatus.NOT_STARTED]: 0,
  [TaskStatus.IN_PROGRESS]: 0.5,
  [TaskStatus.COMPLETED]: 1,
};
