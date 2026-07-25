import React from 'react';
import { Link } from 'react-router-dom';
import { Task, TaskStatus } from '../../types';
import { StatusBadge } from '../ui/StatusBadge';
import { PriorityBadge } from '../ui/PriorityBadge';
import { useAuth } from '../../auth/AuthContext';
import { Calendar, User, MessageSquare, Edit3, Trash2 } from 'lucide-react';

interface TaskCardProps {
  task: Task;
  onStatusChange?: (taskId: string, newStatus: TaskStatus) => void;
  onDelete?: (taskId: string) => void;
}

export const TaskCard: React.FC<TaskCardProps> = ({ task, onStatusChange, onDelete }) => {
  const { role } = useAuth();
  const isManagerOrAdmin = role === 'ADMIN' || role === 'MANAGER';

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs hover:shadow-md transition-all flex flex-col justify-between">
      <div>
        <div className="flex items-start justify-between gap-3 mb-2">
          <Link
            to={`/tasks/${task.id}`}
            className="font-semibold text-slate-900 text-base hover:text-blue-600 transition-colors line-clamp-1"
          >
            {task.title}
          </Link>
          <div className="flex items-center gap-2 shrink-0">
            <PriorityBadge priority={task.priority} />
            <StatusBadge status={task.status} />
          </div>
        </div>

        <p className="text-sm text-slate-600 line-clamp-2 mb-4">
          {task.description || 'No description provided.'}
        </p>
      </div>

      <div>
        <div className="flex items-center justify-between text-xs text-slate-500 pt-3 border-t border-slate-100 mb-4">
          <div className="flex items-center gap-1.5">
            <User className="w-3.5 h-3.5 text-slate-400" />
            <span>
              {task.assignee ? task.assignee.name : <span className="italic text-slate-400">Unassigned</span>}
            </span>
          </div>

          {task.dueDate && (
            <div className="flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-slate-400" />
              <span>{new Date(task.dueDate).toLocaleDateString()}</span>
            </div>
          )}
        </div>

        <div className="flex items-center justify-between gap-2 pt-2">
          <div className="flex items-center gap-2">
            <select
              value={task.status}
              onChange={(e) => onStatusChange?.(task.id, e.target.value as TaskStatus)}
              className="text-xs border border-slate-300 rounded-lg px-2.5 py-1 bg-slate-50 text-slate-700 font-medium focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
            >
              <option value="TODO">To Do</option>
              <option value="IN_PROGRESS">In Progress</option>
              <option value="DONE">Done</option>
            </select>

            <Link
              to={`/tasks/${task.id}`}
              className="inline-flex items-center gap-1 text-xs text-slate-500 hover:text-blue-600 px-2 py-1 rounded-md hover:bg-slate-100 transition-colors"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>Comments</span>
            </Link>
          </div>

          {isManagerOrAdmin && (
            <div className="flex items-center gap-1">
              <Link
                to={`/tasks/${task.id}/edit`}
                title="Edit Task"
                className="p-1.5 text-slate-500 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
              >
                <Edit3 className="w-4 h-4" />
              </Link>
              {onDelete && (
                <button
                  onClick={() => onDelete(task.id)}
                  title="Delete Task"
                  className="p-1.5 text-slate-500 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
