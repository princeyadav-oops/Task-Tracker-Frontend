import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { taskApi } from '../api/task.api';
import { userApi } from '../api/user.api';
import { useAuth } from '../auth/AuthContext';
import { Task, User, TaskStatus, Priority, PaginationInfo } from '../types';
import { TaskCard } from '../components/tasks/TaskCard';
import { Pagination } from '../components/ui/Pagination';
import { Spinner } from '../components/ui/Spinner';
import { useToast } from '../components/ui/Toast';
import { Search, PlusSquare, SlidersHorizontal, Filter, RefreshCw } from 'lucide-react';

export const TaskListPage: React.FC = () => {
  const { role } = useAuth();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [pagination, setPagination] = useState<PaginationInfo>({
    total: 0,
    page: 1,
    limit: 9,
    totalPages: 1,
  });
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const { showToast } = useToast();

  // Filter States
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<TaskStatus | ''>('');
  const [priorityFilter, setPriorityFilter] = useState<Priority | ''>('');
  const [assigneeFilter, setAssigneeFilter] = useState('');

  const isManagerOrAdmin = role === 'ADMIN' || role === 'MANAGER';
  const isAdmin = role === 'ADMIN';

  const fetchTasks = async (page: number = 1) => {
    try {
      setLoading(true);
      const res = await taskApi.getTasks({
        page,
        limit: 9,
        search: search.trim() || undefined,
        status: statusFilter || undefined,
        priority: priorityFilter || undefined,
        assignee: assigneeFilter || undefined,
      });

      setTasks(res?.tasks || []);
      if (res?.pagination) {
        setPagination(res.pagination);
      }
    } catch (err: any) {
      showToast(err.response?.data?.error?.message || 'Failed to load tasks', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks(1);
  }, [statusFilter, priorityFilter, assigneeFilter]);

  useEffect(() => {
    if (isManagerOrAdmin) {
      userApi
        .getUsers()
        .then(setUsers)
        .catch(() => { });
    }
  }, [isManagerOrAdmin]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    fetchTasks(1);
  };

  const handleStatusChange = async (taskId: string, newStatus: TaskStatus) => {
    try {
      const updated = await taskApi.updateTask(taskId, { status: newStatus });
      setTasks((prev) => prev.map((t) => (t.id === taskId ? updated : t)));
      showToast('Task status updated', 'success');
    } catch (err: any) {
      showToast(err.response?.data?.error?.message || 'Failed to update task status', 'error');
    }
  };

  const handleDeleteTask = async (taskId: string) => {
    if (!window.confirm('Are you sure you want to delete this task?')) return;

    try {
      await taskApi.deleteTask(taskId);
      setTasks((prev) => prev.filter((t) => t.id !== taskId));
      showToast('Task deleted successfully', 'success');
    } catch (err: any) {
      showToast(err.response?.data?.error?.message || 'Failed to delete task', 'error');
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Task Management</h1>
          <p className="text-slate-500 text-sm mt-0.5">
            {role === 'MEMBER'
              ? 'Showing tasks assigned to you'
              : 'Browse, search, and manage all tenant tasks'}
          </p>
        </div>

        {isManagerOrAdmin && (
          <Link
            to="/tasks/new"
            className="inline-flex items-center gap-2 px-4 py-2.5 bg-blue-600 text-white font-semibold text-sm rounded-xl hover:bg-blue-700 transition-colors shadow-md shadow-blue-500/20 shrink-0"
          >
            <PlusSquare className="w-4 h-4" />
            <span>Create Task</span>
          </Link>
        )}
      </div>

      {/* Filter Bar */}
      <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-xs space-y-4">
        <form onSubmit={handleSearchSubmit} className="flex gap-2">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by title or description..."
              className="w-full pl-9 pr-4 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
            />
          </div>
          <button
            type="submit"
            className="px-4 py-2 bg-slate-900 text-white font-medium text-sm rounded-lg hover:bg-slate-800 transition-colors"
          >
            Search
          </button>
        </form>

        <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-slate-100 text-xs">
          <div className="flex items-center gap-1 text-slate-500 font-semibold uppercase tracking-wider">
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span>Filters:</span>
          </div>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as any)}
            className="border border-slate-300 rounded-lg px-3 py-1.5 bg-slate-50 text-slate-700 font-medium outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">All Statuses</option>
            <option value="TODO">To Do</option>
            <option value="IN_PROGRESS">In Progress</option>
            <option value="DONE">Done</option>
          </select>

          <select
            value={priorityFilter}
            onChange={(e) => setPriorityFilter(e.target.value as any)}
            className="border border-slate-300 rounded-lg px-3 py-1.5 bg-slate-50 text-slate-700 font-medium outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">All Priorities</option>
            <option value="LOW">Low Priority</option>
            <option value="MEDIUM">Medium Priority</option>
            <option value="HIGH">High Priority</option>
          </select>

          {isManagerOrAdmin && users.length > 0 && (
            <select
              value={assigneeFilter}
              onChange={(e) => setAssigneeFilter(e.target.value)}
              className="border border-slate-300 rounded-lg px-3 py-1.5 bg-slate-50 text-slate-700 font-medium outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">All Assignees</option>
              {users.map((u) => (
                <option key={u.id} value={u.id}>
                  {u.name} ({u.role})
                </option>
              ))}
            </select>
          )}

          {(statusFilter || priorityFilter || assigneeFilter || search) && (
            <button
              onClick={() => {
                setStatusFilter('');
                setPriorityFilter('');
                setAssigneeFilter('');
                setSearch('');
                fetchTasks(1);
              }}
              className="inline-flex items-center gap-1 text-rose-600 hover:text-rose-700 font-medium ml-auto"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Reset Filters</span>
            </button>
          )}
        </div>
      </div>

      {/* Task Grid */}
      {loading ? (
        <Spinner size="md" text="Loading tasks..." />
      ) : tasks.length === 0 ? (
        <div className="bg-white rounded-xl border border-slate-200 p-12 text-center text-slate-400">
          <Filter className="w-12 h-12 text-slate-300 mx-auto mb-3" />
          <h3 className="text-base font-semibold text-slate-700">No tasks found</h3>
          <p className="text-sm mt-1">Try adjusting your search criteria or filters.</p>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {tasks.map((task) => (
              <TaskCard
                key={task.id}
                task={task}
                onStatusChange={handleStatusChange}
                onDelete={isManagerOrAdmin ? handleDeleteTask : undefined}
              />
            ))}
          </div>

          <Pagination pagination={pagination} onPageChange={(page) => fetchTasks(page)} />
        </div>
      )}
    </div>
  );
};
