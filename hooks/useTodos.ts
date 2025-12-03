import { useReducer } from 'react';
import { Task, TaskAction, TaskState } from './types';

const initialState: TaskState = {
  tasks: []
};

const taskReducer = (state: TaskState, action: TaskAction): TaskState => {
  switch (action.type) {
    case 'ADD_TASK':
      return {
        ...state,
        tasks: [
          {
            id: Date.now().toString(),
            title: action.payload,
            done: false
          },
          ...state.tasks
        ]
      };
    
    case 'TOGGLE_TASK':
      return {
        ...state,
        tasks: state.tasks.map(task =>
          task.id === action.payload
            ? { ...task, done: !task.done }
            : task
        )
      };
    
    case 'REMOVE_TASK':
      return {
        ...state,
        tasks: state.tasks.filter(task => task.id !== action.payload)
      };
    
    default:
      return state;
  }
};

export const useTodos = () => {
  const [state, dispatch] = useReducer(taskReducer, initialState);

  const addTask = (title: string): void => {
    dispatch({ type: 'ADD_TASK', payload: title });
  };

  const toggleTask = (id: string): void => {
    dispatch({ type: 'TOGGLE_TASK', payload: id });
  };

  const removeTask = (id: string): void => {
    dispatch({ type: 'REMOVE_TASK', payload: id });
  };

  return {
    tasks: state.tasks,
    addTask,
    toggleTask,
    removeTask
  };
};
