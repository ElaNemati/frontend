import React, { useState } from 'react';
import { Trash2 } from 'lucide-react';
import { useTaskStore } from '../../store/useTaskStore';
import { Button } from '../common/Button';

export const DeleteConfirmModal = ({ task, onClose }) => {
  const { deleteTask } = useTaskStore();
  const [isDeleting, setIsDeleting] = useState(false);

  if (!task) return null;

  const handleDelete = async () => {
    setIsDeleting(true);
    await deleteTask(task.id);
    setIsDeleting(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-[400px] p-8 flex flex-col items-center text-center animate-in fade-in zoom-in duration-200">
        
        <div className="w-16 h-16 bg-red-50 rounded-full flex items-center justify-center text-red-500 mb-6">
          <Trash2 size={28} />
        </div>

        <h2 className="text-2xl font-bold text-gray-900 mb-2">Delete Task</h2>
        <p className="text-gray-500 text-sm mb-8 px-4 leading-relaxed">
          Are you sure you want to delete this task? This action cannot be undone.
        </p>

        <div className="flex justify-center gap-3 w-full">
          <Button type="button" variant="secondary" onClick={onClose} className="w-1/2 !py-2.5">
            Cancel
          </Button>
          <Button type="button" variant="danger" onClick={handleDelete} isLoading={isDeleting} className="w-1/2 !py-2.5">
            {isDeleting ? 'Deleting...' : 'Delete'}
          </Button>
        </div>
      </div>
    </div>
  );
};