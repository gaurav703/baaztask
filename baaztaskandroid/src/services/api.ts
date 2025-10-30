import axios from 'axios';
import { Task, Project } from '../types';

const API_BASE_URL = 'http://10.183.85.106:3001'; // Your JSON server URL

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
});

export const projectService = {
  getAll: (): Promise<Project[]> => api.get('/projects').then(res => res.data),
  getById: (id: number): Promise<Project> => api.get(`/projects/${id}`).then(res => res.data),
};

export const taskService = {
  getByProject: (projectId: number): Promise<Task[]> => 
    api.get(`/tasks?projectId=${projectId}`).then(res => res.data),
  create: (task: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>): Promise<Task> => 
    api.post('/tasks', {
      ...task,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }).then(res => res.data),
  update: (id: number, updates: Partial<Task>): Promise<Task> => 
    api.patch(`/tasks/${id}`, {
      ...updates,
      updatedAt: new Date().toISOString(),
    }).then(res => res.data),
  delete: (id: number): Promise<void> => api.delete(`/tasks/${id}`),
};