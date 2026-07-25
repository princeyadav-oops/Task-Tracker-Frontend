import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext';
import { taskApi } from '../api/task.api';
import { Task } from '../types';
import { Spinner } from '../components/ui/Spinner';
import { StatusBadge } from '../components/ui/StatusBadge';
import { PriorityBadge } from '../components/ui/PriorityBadge';
import { CheckSquare, Clock, AlertCircle, PlusSquare, ArrowRight, ShieldCheck } from 'lucide-react';

export const DashboardPage: React.FC = () => {
  const { user, role } = useAuth();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadDashboardData = async () => {
      try {
        setLoading(true);
        const res = await taskApi.getTasks({ limit: 100 });
        setTasks(res?.tasks || []);
      } catch (err) {
        console.error('Failed to load dashboard data', err);
      } finally {
        setLoading(false);
      }
    };

    loadDashboardData();
  }, []);

  const todoCount = tasks.filter((t) => t.status === 'TODO').length;
  const inProgressCount = tasks.filter((t) => t.status === 'IN_PROGRESS').length;
  const doneCount = tasks.filter((t) => t.status === 'DONE').length;
  const highPriorityCount = tasks.filter((t) => t.priority === 'HIGH').length;

  const isManagerOrAdmin = role === 'ADMIN' || role === 'MANAGER';

  return (
    <div className="space-y-8">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-2xl p-6 text-white shadow-lg flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight">
            Welcome back, {user?.name || 'User'}! 👋
          </h1>
          <p className="text-blue-100 text-sm mt-1 flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-blue-200" />
            <span>
              {role === 'MEMBER'
                ? 'Member View — Showing tasks assigned to you.'
                : role === 'MANAGER'
                  ? 'Manager View — Managing team tasks and assignments.'
                  : 'Admin View — Full tenant administration and user access.'}
            </span>
          </p>
        </div>

        {isManagerOrAdmin && (
          <Link
            to="/tasks/new"
            className="inline-flex items-center gap-2 px-4 py-2.5 bg-white text-blue-700 font-semibold text-sm rounded-xl hover:bg-blue-50 transition-all shadow-md shrink-0"
          >
            <PlusSquare className="w-4 h-4" />
            <span>Create Task</span>
          </Link>
        )}
      </div>

      {/* Metrics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs flex items-center justify-between">
          <div>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Total Tasks</p>
            <h3 className="text-2xl font-bold text-slate-900 mt-1">{tasks.length}</h3>
          </div>
          <div className="w-10 h-10 bg-slate-100 text-slate-700 rounded-xl flex items-center justify-center">
            <CheckSquare className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs flex items-center justify-between">
          <div>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">To Do</p>
            <h3 className="text-2xl font-bold text-slate-900 mt-1">{todoCount}</h3>
          </div>
          <div className="w-10 h-10 bg-slate-100 text-slate-600 rounded-xl flex items-center justify-center">
            <Clock className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs flex items-center justify-between">
          <div>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">In Progress</p>
            <h3 className="text-2xl font-bold text-blue-600 mt-1">{inProgressCount}</h3>
          </div>
          <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center">
            <Clock className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs flex items-center justify-between">
          <div>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">High Priority</p>
            <h3 className="text-2xl font-bold text-rose-600 mt-1">{highPriorityCount}</h3>
          </div>
          <div className="w-10 h-10 bg-rose-50 text-rose-600 rounded-xl flex items-center justify-center">
            <AlertCircle className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Recent Tasks List */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs">
        <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-100">
          <h2 className="text-lg font-bold text-slate-900">Recent Tasks</h2>
          <Link
            to="/tasks"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 hover:text-blue-700"
          >
            <span>View All Tasks</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {loading ? (
          <Spinner size="md" text="Loading dashboard metrics..." />
        ) : tasks.length === 0 ? (
          <div className="text-center py-12 text-slate-400 text-sm">
            No tasks found for your account.
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {tasks.slice(0, 5).map((task) => (
              <div key={task.id} className="py-3.5 flex items-center justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <Link
                    to={`/tasks/${task.id}`}
                    className="font-semibold text-slate-900 text-sm hover:text-blue-600 truncate block"
                  >
                    {task.title}
                  </Link>
                  <p className="text-xs text-slate-500 truncate mt-0.5">
                    {task.assignee ? `Assigned to ${task.assignee.name}` : 'Unassigned'}
                  </p>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  <PriorityBadge priority={task.priority} />
                  <StatusBadge status={task.status} />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
