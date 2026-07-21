import React, { useState } from 'react';
import { Plus, LogIn } from 'lucide-react';
import { Button } from '../common/Button';
import { useTaskStore } from '../../store/useTaskStore';
import { TaskDetailModal } from '../tasks/TaskDetailModal';

export const Sidebar = () => {
  const { tasks } = useTaskStore();
  const [selectedTask, setSelectedTask] = useState(null);

  return (
    <>
      <aside className="w-64 bg-[#1e293b] h-screen sticky top-0 flex flex-col text-slate-300 shadow-xl z-20">
        <div className="p-6">
          <div className="flex items-center gap-2 text-white mb-8">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center shadow-md">
              <span className="font-bold text-lg">P</span>
            </div>
            <div>
              <h1 className="font-bold text-lg leading-tight tracking-wide">TM</h1>
              <p className="text-xs text-slate-400">v1.0</p>
            </div>
          </div>
          <Button className="w-full justify-center mb-4">
            <Plus size={16} /> New Project
          </Button>
        </div>

        <div className="px-4 flex-1 overflow-y-auto">
          <h2 className="text-[10px] font-bold text-slate-500 mb-3 px-2 uppercase tracking-widest">
            My Tasks
          </h2>
          <nav className="flex flex-col gap-1">
            {!Array.isArray(tasks) || tasks.length === 0 ? (
              <p className="text-xs text-slate-500 px-2 italic">No tasks available</p>
            ) : (
              tasks.map(task => (
                <button 
                  key={task.id || Math.random()} 
                  onClick={() => setSelectedTask(task)}
                  className="w-full text-left flex items-center gap-3 px-2 py-2.5 rounded-lg text-sm hover:bg-slate-800 transition-colors group cursor-pointer"
                >
                  <div className={`w-2 h-2 rounded-full border-2 flex-shrink-0
                    ${task.status === 'done' ? 'border-green-500 bg-green-500/20' : 
                      task.status === 'in progress' ? 'border-blue-500 bg-blue-500/20' : 
                      'border-slate-400 bg-slate-400/20'}
                  `}></div>
                  <span className="truncate text-slate-300 group-hover:text-white transition-colors">
                    {task.title || 'Untitled Task'}
                  </span>
                </button>
              ))
            )}
          </nav>
        </div>

        <div className="p-4 border-t border-slate-800/50">
          <button 
            className="w-full flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium rounded-lg transition-colors bg-[#0f172a] text-slate-300 border border-slate-700 hover:bg-slate-800 hover:text-white cursor-pointer"
          >
            <LogIn size={16} /> Login
          </button>
        </div>
      </aside>

      <TaskDetailModal task={selectedTask} onClose={() => setSelectedTask(null)} />
    </>
  );
};