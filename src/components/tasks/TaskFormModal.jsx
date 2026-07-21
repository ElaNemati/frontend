import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { X, AlertCircle, Loader2 } from 'lucide-react';
import { useTaskStore } from '../../store/useTaskStore';
import { Button } from '../common/Button';
import { Input } from '../common/Input';

export const TaskFormModal = ({ isOpen, onClose, taskToEdit }) => {
  const { createTask, updateTask } = useTaskStore();
  const [serverError, setServerError] = useState(null);

  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm();

  useEffect(() => {
    if (isOpen) {
      reset({
        title: taskToEdit?.title || '',
        description: taskToEdit?.description || '',
        status: taskToEdit?.status || 'todo'
      });
      setServerError(null);
    }
  }, [taskToEdit, isOpen, reset]);

  if (!isOpen) return null;

  const onSubmit = async (data) => {
    try {
      setServerError(null);
      if (taskToEdit) await updateTask(taskToEdit.id, data);
      else await createTask(data);
      onClose();
    } catch (err) {
      const errorMessage = err.validationErrors 
        ? Object.values(err.validationErrors).join(', ') 
        : err.message || 'An error occurred while saving. Please try again.';
      setServerError(errorMessage);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-sm p-4">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-[500px] overflow-hidden animate-in fade-in zoom-in duration-200">
        <div className="flex justify-between items-center px-8 py-5 border-b border-gray-100">
          <h2 className="text-xl font-bold text-gray-900">
            {taskToEdit ? 'Edit Task' : 'Create New Task'}
          </h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition-colors bg-gray-50 hover:bg-gray-100 p-1.5 rounded-md">
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="p-8 flex flex-col gap-6">
          {serverError && (
            <div className="bg-red-50 border border-red-100 text-red-600 px-4 py-3 rounded-lg text-sm flex items-start gap-3">
              <AlertCircle size={18} className="mt-0.5 flex-shrink-0" />
              <span className="leading-relaxed">{serverError}</span>
            </div>
          )}

          <Input
            label="Project Title"
            placeholder="e.g. Website Redesign Phase"
            error={errors.title?.message}
            {...register('title', { required: 'Title is required' })}
          />

          <div className="flex flex-col gap-1.5 w-full">
            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</label>
            <div className="relative">
              <select
                className="w-full border border-gray-300 rounded-lg px-3 py-2.5 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 bg-white appearance-none text-sm text-gray-800"
                {...register('status', { required: true })}
              >
                <option value="todo">To Do</option>
                <option value="in progress">In Progress</option>
                <option value="done">Done</option>
              </select>
              <div className="absolute inset-y-0 right-3 flex items-center pointer-events-none text-gray-400">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m6 9 6 6 6-6"/></svg>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-1.5 w-full">
            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Description</label>
            <textarea
              placeholder="Detailed requirements for this project phase..."
              className="w-full border border-gray-300 rounded-lg px-3 py-3 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 bg-white min-h-[120px] text-sm text-gray-800 resize-none leading-relaxed"
              {...register('description')}
            />
          </div>

          <div className="flex justify-end gap-3 mt-2 pt-2">
            <Button type="button" variant="outline" onClick={onClose} className="px-6">
              Cancel
            </Button>
            <Button type="submit" isLoading={isSubmitting} className="px-6 min-w-[140px]">
              {isSubmitting ? <><Loader2 size={16} className="animate-spin" /> Saving...</> : (taskToEdit ? 'Update Task' : 'Create Task')}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};