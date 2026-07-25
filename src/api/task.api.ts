import api from './client';
import { ApiResponse, Task, Priority, TaskStatus, PaginationInfo } from '../types';

export interface GetTasksParams {
  page?: number;
  limit?: number;
  status?: TaskStatus;
  priority?: Priority;
  assignee?: string;
  search?: string;
}

export interface CreateTaskPayload {
  title: string;
  description?: string;
  priority?: Priority;
  status?: TaskStatus;
  dueDate?: string | null;
  assignedTo?: string | null;
}

export interface UpdateTaskPayload {
  title?: string;
  description?: string | null;
  priority?: Priority;
  status?: TaskStatus;
  dueDate?: string | null;
  assignedTo?: string | null;
}

export const taskApi = {
  async getTasks(params?: GetTasksParams): Promise<{ tasks: Task[]; pagination?: PaginationInfo }> {
    const res = await api.get<ApiResponse<Task[]>>('/tasks', { params });
    return {
      tasks: res.data.data,
      pagination: res.data.pagination,
    };
  },

  async getTaskById(id: string): Promise<Task> {
    const res = await api.get<ApiResponse<Task>>(`/tasks/${id}`);
    return res.data.data;
  },

  async createTask(payload: CreateTaskPayload): Promise<Task> {
    const res = await api.post<ApiResponse<Task>>('/tasks', payload);
    return res.data.data;
  },

  async updateTask(id: string, payload: UpdateTaskPayload): Promise<Task> {
    const res = await api.put<ApiResponse<Task>>(`/tasks/${id}`, payload);
    return res.data.data;
  },

  async deleteTask(id: string): Promise<{ message: string }> {
    const res = await api.delete<ApiResponse<{ message: string }>>(`/tasks/${id}`);
    return res.data.data;
  },
};
