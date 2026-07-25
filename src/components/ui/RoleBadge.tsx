import React from 'react';
import { Role } from '../../types';

interface RoleBadgeProps {
  role: Role;
}

export const RoleBadge: React.FC<RoleBadgeProps> = ({ role }) => {
  const config = {
    ADMIN: { label: 'Admin', bg: 'bg-purple-50', text: 'text-purple-700', border: 'border-purple-200' },
    MANAGER: { label: 'Manager', bg: 'bg-indigo-50', text: 'text-indigo-700', border: 'border-indigo-200' },
    MEMBER: { label: 'Member', bg: 'bg-slate-100', text: 'text-slate-700', border: 'border-slate-300' },
  };

  const style = config[role] || config.MEMBER;

  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border ${style.bg} ${style.text} ${style.border}`}
    >
      {style.label}
    </span>
  );
};
