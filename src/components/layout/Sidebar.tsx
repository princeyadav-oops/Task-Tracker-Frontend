import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../../auth/AuthContext';
import { LayoutDashboard, CheckSquare, PlusSquare, Users } from 'lucide-react';

export const Sidebar: React.FC = () => {
  const { role } = useAuth();

  const isManagerOrAdmin = role === 'ADMIN' || role === 'MANAGER';
  const isAdmin = role === 'ADMIN';

  const navItems = [
    {
      label: 'Dashboard',
      path: '/dashboard',
      icon: LayoutDashboard,
      show: true,
    },
    {
      label: 'Task List',
      path: '/tasks',
      icon: CheckSquare,
      show: true,
    },
    {
      label: 'Create Task',
      path: '/tasks/new',
      icon: PlusSquare,
      show: isManagerOrAdmin,
    },
    {
      label: 'User Management',
      path: '/users',
      icon: Users,
      show: isAdmin,
    },
  ];

  return (
    <aside className="w-64 bg-white border-r border-slate-200 shrink-0 min-h-[calc(100vh-4rem)] p-4 flex flex-col justify-between">
      <div className="space-y-1">
        <div className="px-3 py-2 text-[11px] font-bold tracking-wider text-slate-400 uppercase">
          Navigation
        </div>
        {navItems
          .filter((item) => item.show)
          .map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${isActive
                    ? 'bg-blue-50 text-blue-600 font-semibold shadow-xs'
                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                  }`
                }
              >
                <Icon className="w-4 h-4" />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
      </div>

      <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-500 space-y-1">
        <div className="font-medium text-slate-700">Multi-Tenant Mode</div>
        <p className="text-[11px] leading-relaxed text-slate-400">
          All data is strictly scoped to your tenant context.
        </p>
      </div>
    </aside>
  );
};
