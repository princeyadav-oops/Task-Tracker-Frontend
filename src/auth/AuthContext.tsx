import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, Role } from '../types';
import { decodeToken, isTokenExpired } from './tokenUtils';

interface AuthContextType {
  user: User | null;
  token: string | null;
  role: Role | null;
  tenantId: string | null;
  isAuthenticated: boolean;
  login: (token: string, user: User) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [token, setToken] = useState<string | null>(() => localStorage.getItem('token'));
  const [user, setUser] = useState<User | null>(() => {
    const savedUser = localStorage.getItem('user');
    return savedUser ? JSON.parse(savedUser) : null;
  });

  useEffect(() => {
    if (token) {
      if (isTokenExpired(token)) {
        logout();
      }
    }
  }, [token]);

  const login = (newToken: string, newUser: User) => {
    localStorage.setItem('token', newToken);
    localStorage.setItem('user', JSON.stringify(newUser));
    setToken(newToken);
    setUser(newUser);
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setToken(null);
    setUser(null);
  };

  const role = user?.role || (token ? decodeToken(token)?.role || null : null);
  const tenantId = user?.tenantId || (token ? decodeToken(token)?.tenantId || null : null);
  const isAuthenticated = Boolean(token && user && !isTokenExpired(token));

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        role,
        tenantId,
        isAuthenticated,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
