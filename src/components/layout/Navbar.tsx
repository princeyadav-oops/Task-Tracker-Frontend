import React from 'react';
import { useAuth } from '../../auth/AuthContext';
import { RoleBadge } from '../ui/RoleBadge';
import { LogOut, User as UserIcon, Building2 } from 'lucide-react';

export const Navbar: React.FC = () => {
  const { user, logout } = useAuth();

  return (
    <header className="h-16 bg-white border-b border-slate-200 px-6 flex items-center justify-between sticky top-0 z-30 shadow-sm">
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-lg shadow-md shadow-blue-500/20">
          ST
        </div>
        <div>
          <h1 className="font-bold text-slate-900 text-base leading-none">TaskTracker SaaS</h1>
          <p className="text-xs text-slate-500 mt-1 flex items-center gap-1">
            <Building2 className="w-3 h-3 text-slate-400" />
            <span className="font-mono text-[11px] truncate max-w-[140px]">
              {user?.tenantId || 'Tenant'}
            </span>
          </p>
        </div>
      </div>

      <div className="flex items-center gap-4">
        {user && (
          <div className="flex items-center gap-3 bg-slate-50 border border-slate-200 px-3 py-1.5 rounded-full">
            <div className="w-7 h-7 bg-slate-200 rounded-full flex items-center justify-center text-slate-600 font-semibold text-xs">
              <UserIcon className="w-4 h-4" />
            </div>
            <div className="flex flex-col text-left">
              <span className="text-xs font-semibold text-slate-800 leading-tight">{user.name}</span>
              <span className="text-[10px] text-slate-500 truncate max-w-[120px]">{user.email}</span>
            </div>
            <RoleBadge role={user.role} />
          </div>
        )}

        <button
          onClick={logout}
          title="Logout"
          className="flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-rose-600 hover:bg-rose-50 px-3 py-2 rounded-lg transition-colors border border-transparent hover:border-rose-200"
        >
          <LogOut className="w-4 h-4" />
          <span>Logout</span>
        </button>
      </div>
    </header>
  );
};
