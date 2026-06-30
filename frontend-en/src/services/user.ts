import api from './api';
import { Token, User } from '../types';

export interface LoginData {
  email: string;
  password: string;
}

export interface RegisterData {
  email: string;
  password: string;
  name: string;
}

export interface UpdateData {
  name?: string;
  industry?: string;
}

export const userService = {
  login: async (data: LoginData): Promise<Token> => {
    const response = await api.post<Token>('/users/login', data);
    return response.data;
  },

  register: async (data: RegisterData): Promise<User> => {
    const response = await api.post<User>('/users/register', data);
    return response.data;
  },

  getCurrentUser: async (): Promise<User> => {
    const response = await api.get<User>('/users/me');
    return response.data;
  },

  updateCurrentUser: async (data: UpdateData): Promise<User> => {
    const response = await api.put<User>('/users/me', data);
    return response.data;
  },
};