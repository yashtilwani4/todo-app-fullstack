import axiosInstance from './axios';

export interface SignupData {
  name: string;
  email: string;
  password: string;
}

export interface LoginData {
  email: string;
  password: string;
}

export const signup = async (data: SignupData) => {
  const response = await axiosInstance.post('/auth/signup', data);
  return response.data;
};

export const login = async (data: LoginData) => {
  const response = await axiosInstance.post('/auth/login', data);
  return response.data;
};

export const getMe = async () => {
  const response = await axiosInstance.get('/users/me');
  return response.data;
};
