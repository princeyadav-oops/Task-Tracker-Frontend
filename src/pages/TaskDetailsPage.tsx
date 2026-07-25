import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { taskApi } from '../api/task.api';
import { useAuth } from '../auth/AuthContext';
import { Task, TaskStatus } from '../types';
import { StatusBadge } from '../components/ui/StatusBadge';
import { PriorityBadge } from '../components/ui/PriorityBadge';
import { CommentThread } from '../components/tasks/CommentThread';
import { Spinner } from '../components/ui/Spinner';
import { useToast } from '../components/ui/Toast';
import { ArrowLeft, Calendar, User, Clock, Edit3, Trash2 } from 'lucide-react';

export const TaskDetailsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { role } = useAuth();
  const { showToast } = useToast();

  const [task, setTask] = useState<Task | null>(null);
  const [loading, setLoading] = useState(true);

  const isManagerOrAdmin = role === 'ADMIN' || role === 'MANAGER';

  useEffect(() => {
    if (!id) return;

    const fetchTaskDetails = async () => {
      try {
        setLoading(true);
        const data = await taskApi.getTaskById(id);
        setTask(data);
      } catch (err: any) {
        showToast(err.response?.data?.error?.message || 'Failed to load task details', 'error');
        navigate('/tasks');
      } finally {
        setLoading(false);
      }
    };

    fetchTaskDetails();
  }, [id]);

  const handleStatusChange = async (newStatus: TaskStatus) => {
    if (!task) return;

    try {
      const updated = await taskApi.updateTask(task.id, { status: newStatus });
      setTask(updated);
      showToast('Status updated successfully', 'success');
    } catch (err: any) {
      showToast(err.response?.data?.error?.message || 'Failed to update status', 'error');
    }
  };

  const handleDelete = async () => {
    if (!task || !window.confirm('Are you sure you want to delete this task?')) return;

    try {
      await taskApi.deleteTask(task.id);
      showToast('Task deleted successfully', 'success');
      navigate('/tasks');
    } catch (err: any) {
      showToast(err.response?.data?.error?.message || 'Failed to delete task', 'error');
    }
  };

  if (loading) {
    return <Spinner size="lg" text="Loading task details..." />;
  }

  if (!task) {
    return (
      <div className="text-center py-12">
        <h3 className="text-lg font-bold text-slate-800">Task Not Found</h3>
        <Link to="/tasks" className="text-blue-600 text-sm hover:underline mt-2 inline-block">
          Return to Task List
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      {/* Back Header */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => navigate('/tasks')}
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Task List</span>
        </button>

        {isManagerOrAdmin && (
          <div className="flex items-center gap-2">
            <Link
              to={`/tasks/${task.id}/edit`}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-slate-100 text-slate-700 font-medium text-xs rounded-lg hover:bg-slate-200 transition-colors"
            >
              <Edit3 className="w-4 h-4" />
              <span>Edit Task</span>
            </Link>
            <button
              onClick={handleDelete}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-rose-50 text-rose-700 font-medium text-xs rounded-lg hover:bg-rose-100 transition-colors"
            >
              <Trash2 className="w-4 h-4" />
              <span>Delete</span>
            </button>
          </div>
        )}
      </div>

      {/* Main Task Header Card */}
      <div className="bg-white rounded-2xl border border-slate-200 p-8 shadow-xs space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <PriorityBadge priority={task.priority} />
              <StatusBadge status={task.status} />
            </div>
            <h1 className="text-2xl font-extrabold text-slate-900 leading-snug">{task.title}</h1>
          </div>

          <div className="shrink-0 flex items-center gap-2 bg-slate-50 border border-slate-200 p-2 rounded-xl">
            <span className="text-xs font-semibold text-slate-600 pl-2">Status:</span>
            <select
              value={task.status}
              onChange={(e) => handleStatusChange(e.target.value as TaskStatus)}
              className="text-xs font-semibold border border-slate-300 rounded-lg px-3 py-1.5 bg-white text-slate-800 outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="TODO">To Do</option>
              <option value="IN_PROGRESS">In Progress</option>
              <option value="DONE">Done</option>
            </select>
          </div>
        </div>

        <div>
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Description</h3>
          <p className="text-slate-700 text-sm leading-relaxed whitespace-pre-wrap bg-slate-50 border border-slate-100 p-4 rounded-xl">
            {task.description || 'No detailed description provided.'}
          </p>
        </div>

        {/* Metadata Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-slate-100 text-xs">
          <div className="flex items-center gap-2 text-slate-600">
            <User className="w-4 h-4 text-slate-400" />
            <div>
              <span className="text-slate-400 block text-[10px] uppercase font-bold">Assignee</span>
              <span className="font-semibold text-slate-800">
                {task.assignee ? task.assignee.name : 'Unassigned'}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 text-slate-600">
            <User className="w-4 h-4 text-slate-400" />
            <div>
              <span className="text-slate-400 block text-[10px] uppercase font-bold">Created By</span>
              <span className="font-semibold text-slate-800">
                {task.creator ? task.creator.name : 'System User'}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 text-slate-600">
            <Calendar className="w-4 h-4 text-slate-400" />
            <div>
              <span className="text-slate-400 block text-[10px] uppercase font-bold">Due Date</span>
              <span className="font-semibold text-slate-800">
                {task.dueDate ? new Date(task.dueDate).toLocaleDateString() : 'No due date set'}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Comment Thread */}
      <CommentThread taskId={task.id} />
    </div>
  );
};
