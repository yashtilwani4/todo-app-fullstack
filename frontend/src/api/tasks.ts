import axiosInstance from './axios';

export interface Task {
  id: number;
  title: string;
  description?: string;
  status: 'Pending' | 'In Progress' | 'Completed';
  user_id: number;
  created_at: string;
  updated_at: string;
}

export interface CreateTaskData {
  title: string;
  description?: string;
}

export interface UpdateTaskData {
  title?: string;
  description?: string;
  status?: 'Pending' | 'In Progress' | 'Completed';
}

export const getTasks = async (status?: string) => {
  const params = status ? { status } : {};
  const response = await axiosInstance.get('/tasks', { params });
  return response.data;
};

export const getTask = async (id: number) => {
  const response = await axiosInstance.get(`/tasks/${id}`);
  return response.data;
};

export const createTask = async (data: CreateTaskData) => {
  const response = await axiosInstance.post('/tasks', data);
  return response.data;
};

export const updateTask = async (id: number, data: UpdateTaskData) => {
  const response = await axiosInstance.put(`/tasks/${id}`, data);
  return response.data;
};

export const deleteTask = async (id: number) => {
  const response = await axiosInstance.delete(`/tasks/${id}`);
  return response.data;
};
