import { jwtDecode } from 'jwt-decode';
import { Role } from '../types';

export interface JwtPayload {
  userId: string;
  role: Role;
  tenantId: string;
  exp?: number;
}

export function decodeToken(token: string): JwtPayload | null {
  try {
    return jwtDecode<JwtPayload>(token);
  } catch (error) {
    return null;
  }
}

export function isTokenExpired(token: string): boolean {
  const payload = decodeToken(token);
  if (!payload || !payload.exp) return true;
  return Date.now() >= payload.exp * 1000;
}
