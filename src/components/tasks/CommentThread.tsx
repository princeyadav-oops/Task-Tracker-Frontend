import React, { useState, useEffect } from 'react';
import { Comment } from '../../types';
import { commentApi } from '../../api/comment.api';
import { useToast } from '../ui/Toast';
import { Spinner } from '../ui/Spinner';
import { Send, User as UserIcon, MessageSquare } from 'lucide-react';
import { RoleBadge } from '../ui/RoleBadge';

interface CommentThreadProps {
  taskId: string;
}

export const CommentThread: React.FC<CommentThreadProps> = ({ taskId }) => {
  const [comments, setComments] = useState<Comment[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const { showToast } = useToast();

  const fetchComments = async () => {
    try {
      setLoading(true);
      const data = await commentApi.getComments(taskId);
      setComments(data);
    } catch (err: any) {
      showToast(err.response?.data?.error?.message || 'Failed to load comments', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchComments();
  }, [taskId]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim()) return;

    try {
      setSubmitting(true);
      const created = await commentApi.createComment(taskId, newMessage.trim());
      setComments((prev) => [...prev, created]);
      setNewMessage('');
      showToast('Comment added', 'success');
    } catch (err: any) {
      showToast(err.response?.data?.error?.message || 'Failed to add comment', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs">
      <div className="flex items-center gap-2 mb-6 pb-4 border-b border-slate-100">
        <MessageSquare className="w-5 h-5 text-blue-600" />
        <h3 className="font-bold text-slate-900 text-lg">Activity & Comments ({comments.length})</h3>
      </div>

      {loading ? (
        <Spinner size="sm" text="Loading comments..." />
      ) : comments.length === 0 ? (
        <div className="text-center py-8 text-slate-400 text-sm">
          No comments yet. Be the first to leave a message on this task!
        </div>
      ) : (
        <div className="space-y-4 mb-6 max-h-[400px] overflow-y-auto pr-2">
          {comments.map((comment) => (
            <div key={comment.id} className="flex items-start gap-3 p-3 rounded-lg bg-slate-50 border border-slate-100">
              <div className="w-8 h-8 bg-blue-100 text-blue-700 rounded-full flex items-center justify-center font-bold text-xs shrink-0">
                <UserIcon className="w-4 h-4" />
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between gap-2 mb-1">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-slate-800 text-xs">
                      {comment.creator ? comment.creator.name : 'User'}
                    </span>
                    {comment.creator?.role && <RoleBadge role={comment.creator.role} />}
                  </div>
                  <span className="text-[11px] text-slate-400">
                    {new Date(comment.createdAt).toLocaleString()}
                  </span>
                </div>
                <p className="text-sm text-slate-700 leading-relaxed whitespace-pre-wrap">
                  {comment.message}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}

      <form onSubmit={handleSubmit} className="flex gap-2">
        <input
          type="text"
          value={newMessage}
          onChange={(e) => setNewMessage(e.target.value)}
          placeholder="Write a comment..."
          disabled={submitting}
          className="flex-1 border border-slate-300 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none disabled:opacity-50"
        />
        <button
          type="submit"
          disabled={submitting || !newMessage.trim()}
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-blue-600 text-white font-medium text-sm rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors shadow-sm"
        >
          <Send className="w-4 h-4" />
          <span>Post</span>
        </button>
      </form>
    </div>
  );
};
