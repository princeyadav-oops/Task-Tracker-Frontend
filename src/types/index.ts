export type Role = 'ADMIN' | 'MANAGER' | 'MEMBER';
export type Priority = 'LOW' | 'MEDIUM' | 'HIGH';
export type TaskStatus = 'TODO' | 'IN_PROGRESS' | 'DONE';

export interface User {
  id: string;
  tenantId: string;
  name: string;
  email: string;
  role: Role;
  createdAt: string;
}

export interface Task {
  id: string;
  tenantId: string;
  title: string;
  description?: string | null;
  priority: Priority;
  status: TaskStatus;
  dueDate?: string | null;
  createdBy: string;
  assignedTo?: string | null;
  createdAt: string;
  updatedAt: string;
  creator?: User;
  assignee?: User | null;
}

export interface Comment {
  id: string;
  taskId: string;
  tenantId: string;
  message: string;
  createdBy: string;
  createdAt: string;
  creator?: User;
}

export interface AuthResult {
  user: User;
  token: string;
}

export interface PaginationInfo {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  pagination?: PaginationInfo;
  error?: {
    message: string;
    details?: any;
  };
}
