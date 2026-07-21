import React from 'react';
import { Search, Plus, Download, Bell } from 'lucide-react';
import { Button } from '../common/Button';

export const Topbar = () => {
  return (
    <header className="h-16 bg-white border-b border-gray-200 px-8 flex items-center justify-between sticky top-0 z-10">
      <div className="relative w-96">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
        <input 
          type="text" 
          placeholder="Search tasks, projects..." 
          className="w-full pl-10 pr-4 py-2 bg-gray-50 border-transparent rounded-lg text-sm focus:bg-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-all"
        />
      </div>
      
      <div className="flex items-center gap-4">
        <button className="flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-gray-900">
          <Plus size={16} /> Add Ticket
        </button>
        <Button className="!py-1.5 shadow-sm">
          <Download size={16} /> Export
        </Button>
        <button className="relative p-2 text-gray-400 hover:text-gray-600">
          <Bell size={20} />
          <span className="absolute top-1.5 right-2 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
        </button>
      </div>
    </header>
  );
};