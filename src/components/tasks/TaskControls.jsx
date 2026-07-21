import React from 'react';
import { useTaskStore } from '../../store/useTaskStore';

export const TaskControls = () => {
  const { queryParams, setQueryParams } = useTaskStore();

  const handleStatusChange = (e) => setQueryParams({ status: e.target.value, page: 1 });
  
  const handleSortChange = (e) => {
    const [sort_by, order] = e.target.value.split('-');
    setQueryParams({ sort_by, order });
  };

  return (
    <div className="flex flex-col sm:flex-row justify-between items-center bg-white border border-gray-200 shadow-sm px-5 py-4 rounded-xl mb-8">
      <div className="flex items-center gap-3">
        <span className="text-sm font-medium text-gray-500">Filter by:</span>

        <select 
            className="border border-gray-200 rounded-lg px-4 py-2 text-sm outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 bg-gray-50 hover:bg-gray-100 transition-colors cursor-pointer"
            value={queryParams.status}
            onChange={handleStatusChange}
          >
          <option value="">All Statuses</option>
          <option value="todo">To Do</option>
          <option value="in progress">In Progress</option>
          <option value="done">Done</option>
        </select>
        <select className="border border-gray-200 rounded-lg px-4 py-2 text-sm outline-none bg-gray-50 hover:bg-gray-100 transition-colors cursor-pointer">
          <option value="">All Assignees</option>
        </select>
      </div>

      <div className="flex items-center gap-3 mt-4 sm:mt-0">
        <span className="text-sm font-medium text-gray-500">Sort:</span>
        <select 
          className="border border-gray-200 rounded-lg px-4 py-2 text-sm outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 bg-gray-50 hover:bg-gray-100 transition-colors cursor-pointer"
          value={`${queryParams.sort_by}-${queryParams.order}`}
          onChange={handleSortChange}
        >
          <option value="created_at-desc">Newest First</option>
          <option value="created_at-asc">Oldest First</option>
        </select>
      </div>
    </div>
  );
};