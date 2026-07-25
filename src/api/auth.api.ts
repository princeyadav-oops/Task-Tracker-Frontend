import api from './client';
import { ApiResponse, AuthResult, Role } from '../types';

export interface SignupPayload {
  tenantName?: string;
  tenantId?: string;
  name: string;
  email: string;
  password: string;
  role?: Role;
}

export interface LoginPayload {
  email: string;
  password: string;
  tenantId?: string;
}

export const authApi = {
  async signup(payload: SignupPayload): Promise<AuthResult> {
    const res = await api.post<ApiResponse<AuthResult>>('/auth/signup', payload);
    return res.data.data;
  },

  async login(payload: LoginPayload): Promise<AuthResult> {
    const res = await api.post<ApiResponse<AuthResult>>('/auth/login', payload);
    return res.data.data;
  },
};
