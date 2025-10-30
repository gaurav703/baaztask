export interface Project {
  id: string;
  name: string;
  description: string;
  status: 'Planning' | 'In Progress' | 'Completed' | 'On Hold';
  progress: number;
  createdAt: string;
  updatedAt: string;
  color: 'blue' | 'green' | 'purple' | 'orange' | 'indigo' | 'red';
}

export interface Task {
  id: string;
  projectId: string;
  name: string;
  startDate: string;
  endDate: string;
  status: 'Todo' | 'In Progress' | 'Done';
  assignee: string;
  priority: 'Low' | 'Medium' | 'High';
  description: string;
}

export type TaskStatus = 'Todo' | 'In Progress' | 'Done';
export type ProjectStatus = 'Planning' | 'In Progress' | 'Completed' | 'On Hold';

export interface Toast {
  id: string;
  type: 'success' | 'error' | 'info' | 'warning';
  message: string;
  duration?: number;
}