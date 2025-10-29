import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { BoardState, Task } from '../types';

const initialState: BoardState = {
  tasks: {
    'task-1': {
      id: 'task-1',
      title: 'Set up project structure',
      description: 'Initialize the project with necessary folders and files',
      priority: 'high',
      assignee: 'John Doe',
      tags: ['setup', 'infrastructure'],
      createdAt: '2024-01-15T09:00:00Z',
      updatedAt: '2024-01-15T09:00:00Z',
    },
    'task-2': {
      id: 'task-2',
      title: 'Design user interface',
      description: 'Create wireframes and mockups for the application',
      priority: 'medium',
      assignee: 'Jane Smith',
      tags: ['design', 'ui'],
      createdAt: '2024-01-15T10:00:00Z',
      updatedAt: '2024-01-15T10:00:00Z',
    },
    'task-3': {
      id: 'task-3',
      title: 'Implement authentication',
      description: 'Add login and signup functionality',
      priority: 'high',
      assignee: 'Bob Johnson',
      tags: ['auth', 'security'],
      createdAt: '2024-01-15T11:00:00Z',
      updatedAt: '2024-01-15T11:00:00Z',
    },
    'task-4': {
      id: 'task-4',
      title: 'Write unit tests',
      description: 'Add comprehensive test coverage for components',
      priority: 'medium',
      assignee: 'Alice Brown',
      tags: ['testing', 'quality'],
      createdAt: '2024-01-15T12:00:00Z',
      updatedAt: '2024-01-15T12:00:00Z',
    },
    'task-5': {
      id: 'task-5',
      title: 'Deploy to production',
      description: 'Set up CI/CD pipeline and deploy application',
      priority: 'low',
      assignee: 'Charlie Wilson',
      tags: ['deployment', 'devops'],
      createdAt: '2024-01-15T13:00:00Z',
      updatedAt: '2024-01-15T13:00:00Z',
    },
  },
  columns: {
    todo: {
      id: 'todo',
      title: 'To Do',
      taskIds: ['task-1', 'task-2'],
    },
    'in-progress': {
      id: 'in-progress',
      title: 'In Progress',
      taskIds: ['task-3'],
    },
    'in-review': {
      id: 'in-review',
      title: 'In Review',
      taskIds: ['task-4'],
    },
    done: {
      id: 'done',
      title: 'Done',
      taskIds: ['task-5'],
    },
  },
  columnOrder: ['todo', 'in-progress', 'in-review', 'done'],
};

const boardSlice = createSlice({
  name: 'board',
  initialState,
  reducers: {
    moveTask: (
      state,
      action: PayloadAction<{
        taskId: string;
        sourceColumnId: string;
        destinationColumnId: string;
        destinationIndex: number;
      }>
    ) => {
      const { taskId, sourceColumnId, destinationColumnId, destinationIndex } =
        action.payload;

      // Remove task from source column
      const sourceColumn = state.columns[sourceColumnId];
      sourceColumn.taskIds = sourceColumn.taskIds.filter(id => id !== taskId);

      // Add task to destination column
      const destinationColumn = state.columns[destinationColumnId];
      destinationColumn.taskIds.splice(destinationIndex, 0, taskId);

      // Update task timestamp
      if (state.tasks[taskId]) {
        state.tasks[taskId].updatedAt = new Date().toISOString();
      }
    },
    reorderTask: (
      state,
      action: PayloadAction<{
        columnId: string;
        sourceIndex: number;
        destinationIndex: number;
      }>
    ) => {
      const { columnId, sourceIndex, destinationIndex } = action.payload;
      const column = state.columns[columnId];
      const [movedTaskId] = column.taskIds.splice(sourceIndex, 1);
      column.taskIds.splice(destinationIndex, 0, movedTaskId);
    },
    addTask: (
      state,
      action: PayloadAction<{ task: Task; columnId: string }>
    ) => {
      const { task, columnId } = action.payload;
      state.tasks[task.id] = task;
      state.columns[columnId].taskIds.push(task.id);
    },
    updateTask: (state, action: PayloadAction<Task>) => {
      const task = action.payload;
      state.tasks[task.id] = {
        ...task,
        updatedAt: new Date().toISOString(),
      };
    },
    deleteTask: (state, action: PayloadAction<string>) => {
      const taskId = action.payload;

      // Remove from tasks
      delete state.tasks[taskId];

      // Remove from all columns
      Object.values(state.columns).forEach(column => {
        column.taskIds = column.taskIds.filter(id => id !== taskId);
      });
    },
  },
});

export const { moveTask, reorderTask, addTask, updateTask, deleteTask } =
  boardSlice.actions;
export default boardSlice.reducer;
