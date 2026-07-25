import React from 'react';
import { Navbar } from './Navbar';
import { Sidebar } from './Sidebar';
import { ToastProvider } from '../ui/Toast';

export const LayoutShell: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <ToastProvider>
      <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
        <Navbar />
        <div className="flex flex-1">
          <Sidebar />
          <main className="flex-1 p-8 max-w-7xl mx-auto w-full">{children}</main>
        </div>
      </div>
    </ToastProvider>
  );
};
