import React, { useState } from 'react';
import { Calendar, MoreVertical, Pencil, Trash2 } from 'lucide-react';

export const TaskItem = ({ task, onEdit, onDelete }) => {
  const [showMenu, setShowMenu] = useState(false);

  const getStatusStyle = (status) => {
    switch (status?.toLowerCase()) {
      case 'done': return 'bg-green-100 text-green-700';
      case 'in progress': return 'bg-blue-100 text-blue-700';
      default: return 'bg-yellow-100 text-yellow-700';
    }
  };

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-5 hover:shadow-md transition-all relative">
      <div className="flex justify-between items-start mb-3">
        <span className={`text-xs font-semibold px-2.5 py-1 rounded-full uppercase ${getStatusStyle(task.status)}`}>
          {task.status || 'todo'}
        </span>
        <div className="relative">
          <button onClick={() => setShowMenu(!showMenu)} className="p-1 text-gray-400 hover:text-gray-600 rounded-md hover:bg-gray-50 cursor-pointer">
            <MoreVertical size={16} />
          </button>
          
          {showMenu && (
            <div className="absolute right-0 mt-1 w-32 bg-white border border-gray-200 shadow-lg rounded-lg py-1 z-10">
              <button onClick={() => { setShowMenu(false); onEdit(task); }} className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-2 cursor-pointer">
                <Pencil size={14} /> Edit
              </button>
              <button onClick={() => { setShowMenu(false); onDelete(task); }} className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 flex items-center gap-2 cursor-pointer">
                <Trash2 size={14} /> Delete
              </button>
            </div>
          )}
        </div>
      </div>

      <h3 className="text-gray-900 font-semibold mb-2 line-clamp-1">{task.title}</h3>
      <p className="text-gray-500 text-sm mb-6 line-clamp-2 min-h-[40px]">
        {task.description || 'No description provided for this task.'}
      </p>

      <div className="flex items-center justify-between text-gray-400">
        <div className="flex items-center gap-1.5 text-xs font-medium">
          <Calendar size={14} />
          <span>{new Date(task.created_at || new Date()).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
        </div>
        <div className="w-6 h-6 rounded-full bg-slate-800 text-white flex items-center justify-center text-[10px] font-bold">
          AH
        </div>
      </div>
    </div>
  );
};