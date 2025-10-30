import type { Project, Task } from '../types';

const API_BASE = 'http://localhost:3001';

export const api = {
  // Projects
  getProjects: async (): Promise<Project[]> => {
    const response = await fetch(`${API_BASE}/projects`);
    return response.json();
  },

  getProject: async (id: string): Promise<Project> => {
    const response = await fetch(`${API_BASE}/projects/${id}`);
    return response.json();
  },

  createProject: async (project: Omit<Project, 'id'>): Promise<Project> => {
    const response = await fetch(`${API_BASE}/projects`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...project,
        id: Math.random().toString(36).substr(2, 9),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      }),
    });
    return response.json();
  },

  updateProject: async (id: string, project: Partial<Project>): Promise<Project> => {
    const response = await fetch(`${API_BASE}/projects/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...project,
        updatedAt: new Date().toISOString(),
      }),
    });
    return response.json();
  },

  deleteProject: async (id: string): Promise<void> => {
    await fetch(`${API_BASE}/projects/${id}`, { method: 'DELETE' });
  },

  // Tasks
  getTasks: async (projectId: string): Promise<Task[]> => {
    const response = await fetch(`${API_BASE}/tasks?projectId=${projectId}`);
    return response.json();
  },

  createTask: async (task: Omit<Task, 'id'>): Promise<Task> => {
    const response = await fetch(`${API_BASE}/tasks`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...task,
        id: Math.random().toString(36).substr(2, 9),
      }),
    });
    return response.json();
  },

  updateTask: async (id: string, updates: Partial<Task>): Promise<Task> => {
    // First get the current task data
    const currentTaskResponse = await fetch(`${API_BASE}/tasks/${id}`);
    const currentTask = await currentTaskResponse.json();
    
    // Merge the updates with the current task data
    const updatedTask = {
      ...currentTask,
      ...updates
    };
    
    // Send the complete updated task
    const response = await fetch(`${API_BASE}/tasks/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updatedTask),
    });
    return response.json();
  },

  deleteTask: async (id: string): Promise<void> => {
    await fetch(`${API_BASE}/tasks/${id}`, { method: 'DELETE' });
  },
};