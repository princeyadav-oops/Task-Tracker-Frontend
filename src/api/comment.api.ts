import api from './client';
import { ApiResponse, Comment } from '../types';

export const commentApi = {
  async getComments(taskId: string): Promise<Comment[]> {
    const res = await api.get<ApiResponse<Comment[]>>(`/tasks/${taskId}/comments`);
    return res.data.data;
  },

  async createComment(taskId: string, message: string): Promise<Comment> {
    const res = await api.post<ApiResponse<Comment>>(`/tasks/${taskId}/comments`, { message });
    return res.data.data;
  },
};
