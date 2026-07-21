import { create } from 'zustand';
import { taskApi } from '../api/taskApi';

export const useTaskStore = create((set, get) => ({
  tasks: [],
  loading: false,
  error: null,
  totalTasks: 0,
  totalPages: 1,
  
  queryParams: {
    page: 1,
    limit: 10,
    status: '',
    sort: 'created_at-desc'
  },

  setQueryParams: (newParams) => {
    set((state) => ({ 
      queryParams: { ...state.queryParams, ...newParams, page: newParams.page || 1 } 
    }));
    get().fetchTasks();
  },

  fetchTasks: async () => {
    set({ loading: true, error: null });
    try {
      const { queryParams } = get();
      const response = await taskApi.getAll(queryParams);
      
      const paginatedData = response.data || {};
      
      let fetchedTasks = [];
      if (Array.isArray(paginatedData.tasks)) {
        fetchedTasks = paginatedData.tasks;
      } else if (Array.isArray(paginatedData)) {
        fetchedTasks = paginatedData;
      } else if (Array.isArray(response.tasks)) {
        fetchedTasks = response.tasks;
      }

      set({ 
        tasks: fetchedTasks, 
        totalTasks: paginatedData.total_count || paginatedData.total || fetchedTasks.length,
        totalPages: paginatedData.total_pages || 1,
        loading: false 
      });
    } catch (err) {
      set({ error: err.message, loading: false });
    }
  },

  createTask: async (taskData) => {
    set({ loading: true, error: null });
    try {
      await taskApi.create(taskData);
      get().fetchTasks();
    } catch (err) {
      set({ loading: false });
      throw err;
    }
  },

  updateTask: async (id, taskData) => {
    set({ loading: true, error: null });
    try {
      await taskApi.update(id, taskData);
      get().fetchTasks();
    } catch (err) {
      set({ loading: false });
      throw err;
    }
  },

  deleteTask: async (id) => {
    set({ loading: true, error: null });
    try {
      await taskApi.delete(id);
      get().fetchTasks();
    } catch (err) {
      set({ error: err.message, loading: false });
    }
  }
}));