export interface Task {
  id: string;
  title: string;
  done: boolean;
}

export type TaskAction =
  | { type: 'ADD_TASK'; payload: string }
  | { type: 'TOGGLE_TASK'; payload: string }
  | { type: 'REMOVE_TASK'; payload: string };

export interface TaskState {
  tasks: Task[];
}
