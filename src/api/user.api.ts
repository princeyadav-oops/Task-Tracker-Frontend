import api from './client';
import { ApiResponse, User, Role } from '../types';

export const userApi = {
  async getUsers(): Promise<User[]> {
    const res = await api.get<ApiResponse<User[]>>('/users');
    return res.data.data;
  },

  async updateUserRole(id: string, role: Role): Promise<User> {
    const res = await api.put<ApiResponse<User>>(`/users/${id}/role`, { role });
    return res.data.data;
  },
};
