import React from 'react';
import { Priority } from '../../types';

interface PriorityBadgeProps {
  priority: Priority;
}

export const PriorityBadge: React.FC<PriorityBadgeProps> = ({ priority }) => {
  const config = {
    LOW: { label: 'Low', bg: 'bg-gray-100', text: 'text-gray-700', border: 'border-gray-300' },
    MEDIUM: { label: 'Medium', bg: 'bg-amber-50', text: 'text-amber-700', border: 'border-amber-200' },
    HIGH: { label: 'High', bg: 'bg-rose-50', text: 'text-rose-700', border: 'border-rose-200' },
  };

  const style = config[priority] || config.MEDIUM;

  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${style.bg} ${style.text} ${style.border}`}
    >
      {style.label}
    </span>
  );
};
