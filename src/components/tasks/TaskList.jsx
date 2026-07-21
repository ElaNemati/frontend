import React, { useEffect, useState } from 'react';
import { Search, AlertTriangle, ArrowLeft, Plus } from 'lucide-react';
import { useTaskStore } from '../../store/useTaskStore';
import { TaskItem } from './TaskItem';
import { TaskControls } from './TaskControls';
import { Button } from '../common/Button';
import { TaskFormModal } from './TaskFormModal';
import { DeleteConfirmModal } from './DeleteConfirmModal';

export const TaskList = () => {
  const { tasks, loading, error, fetchTasks, totalTasks, queryParams, setQueryParams } = useTaskStore();
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [taskToEdit, setTaskToEdit] = useState(null);
  const [taskToDelete, setTaskToDelete] = useState(null);

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  const openCreate = () => { setTaskToEdit(null); setIsFormOpen(true); };
  const openEdit = (task) => { setTaskToEdit(task); setIsFormOpen(true); };
  const openDelete = (task) => setTaskToDelete(task);

  const renderSkeletons = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {[1, 2, 3].map(i => (
        <div key={i} className="bg-white border border-gray-100 rounded-xl p-5 shadow-sm animate-pulse">
          <div className="w-16 h-6 bg-gray-200 rounded-full mb-4"></div>
          <div className="w-3/4 h-5 bg-gray-200 rounded-md mb-2"></div>
          <div className="w-full h-4 bg-gray-100 rounded-md mb-6"></div>
          <div className="flex justify-between items-center pt-2">
            <div className="w-20 h-4 bg-gray-200 rounded-md"></div>
            <div className="w-6 h-6 bg-gray-200 rounded-full"></div>
          </div>
        </div>
      ))}
    </div>
  );

  return (
    <div className="w-full">
      <div className="flex items-center gap-2 text-blue-600 font-medium text-sm mb-2 cursor-pointer">
        <ArrowLeft size={16} /> Back to Projects
      </div>
      
      <div className="flex justify-between items-end mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-1">Task Manager</h1>
          <p className="text-gray-500 text-sm">Manage and track progress for Fiber Optic rollout in 14 cities.</p>
        </div>
        <Button onClick={openCreate} className="px-6 py-2.5">
          <Plus size={18} /> Create New Task
        </Button>
      </div>

      <TaskControls />

      {error ? (
        <div className="bg-red-50 border border-red-200 rounded-xl p-5 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="bg-red-100 p-2 rounded-full text-red-600">
              <AlertTriangle size={24} />
            </div>
            <div>
              <h4 className="text-red-800 font-bold text-sm">Something went wrong while fetching tasks</h4>
              <p className="text-red-600 text-sm">{error}</p>
            </div>
          </div>
          <Button variant="danger" onClick={fetchTasks}>Retry</Button>
        </div>
      ) : loading && tasks.length === 0 ? (
        renderSkeletons()
      ) : tasks.length === 0 ? (
        <div className="bg-white border border-gray-200 rounded-2xl p-16 flex flex-col items-center justify-center text-center shadow-sm mt-8">
          <div className="w-20 h-20 bg-blue-50 rounded-full flex items-center justify-center text-blue-200 mb-6 relative">
            <Search size={40} />
            <div className="absolute bottom-2 right-2 bg-blue-100 rounded-full p-1"><div className="w-3 h-3 bg-blue-400 rounded-full"></div></div>
          </div>
          <h3 className="text-xl font-bold text-gray-900 mb-2">No tasks found</h3>
          <p className="text-gray-500 max-w-md mb-6">It looks like there aren't any tasks matching your current filters. Create your first task to get started or try adjusting your search.</p>
          <Button onClick={openCreate}><Plus size={18} /> Create First Task</Button>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 relative">
            {loading && <div className="absolute inset-0 bg-white/40 z-10 backdrop-blur-[1px] rounded-xl" />}
            {tasks.map(task => (
              <TaskItem key={task.id} task={task} onEdit={openEdit} onDelete={openDelete} />
            ))}
          </div>

          <div className="flex justify-between items-center mt-8 pt-6 border-t border-gray-200">
            <p className="text-sm text-gray-500">Showing 1 to {tasks.length} of {totalTasks} tasks</p>
            <div className="flex gap-1">
              <button className="w-8 h-8 flex items-center justify-center rounded border border-gray-300 text-gray-500 hover:bg-gray-50">&lt;</button>
              <button className="w-8 h-8 flex items-center justify-center rounded bg-blue-600 text-white font-medium">1</button>
              <button className="w-8 h-8 flex items-center justify-center rounded border border-gray-300 text-gray-700 hover:bg-gray-50">2</button>
              <button className="w-8 h-8 flex items-center justify-center rounded border border-gray-300 text-gray-700 hover:bg-gray-50">3</button>
              <span className="w-8 h-8 flex items-center justify-center text-gray-500">...</span>
              <button className="w-8 h-8 flex items-center justify-center rounded border border-gray-300 text-gray-500 hover:bg-gray-50">&gt;</button>
            </div>
          </div>
        </>
      )}

      <TaskFormModal isOpen={isFormOpen} onClose={() => setIsFormOpen(false)} taskToEdit={taskToEdit} />
      <DeleteConfirmModal task={taskToDelete} onClose={() => setTaskToDelete(null)} />
    </div>
  );
};