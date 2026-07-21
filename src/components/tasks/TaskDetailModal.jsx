import React from 'react';
import { X, Calendar, CheckCircle2 } from 'lucide-react';
import { Button } from '../common/Button';

export const TaskDetailModal = ({ task, onClose }) => {
  if (!task) return null;

  const getStatusStyle = (status) => {
    switch (status?.toLowerCase()) {
      case 'done': return 'bg-green-100 text-green-700';
      case 'in progress': return 'bg-blue-100 text-blue-700';
      default: return 'bg-yellow-100 text-yellow-700';
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-sm p-4">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-[500px] overflow-hidden animate-in fade-in zoom-in duration-200">
        <div className="flex justify-between items-center px-8 py-5 border-b border-gray-100">
          <h2 className="text-xl font-bold text-gray-900">Task Details</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition-colors bg-gray-50 hover:bg-gray-100 p-1.5 rounded-md">
            <X size={20} />
          </button>
        </div>

        <div className="p-8 flex flex-col gap-6">
          <div className="flex items-center justify-between">
            <span className={`text-xs font-semibold px-3 py-1 rounded-full uppercase ${getStatusStyle(task.status)}`}>
              {task.status || 'todo'}
            </span>
            <div className="flex items-center gap-1.5 text-xs text-gray-400 font-medium">
              <Calendar size={14} />
              <span>{new Date(task.created_at || new Date()).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-bold text-gray-900 mb-2">{task.title}</h3>
            <p className="text-gray-600 text-sm leading-relaxed bg-gray-50 p-4 rounded-xl border border-gray-100 min-h-[100px]">
              {task.description || 'No description provided for this task.'}
            </p>
          </div>

          <div className="flex justify-end pt-2">
            <Button onClick={onClose} className="px-6">Close</Button>
          </div>
        </div>
      </div>
    </div>
  );
};