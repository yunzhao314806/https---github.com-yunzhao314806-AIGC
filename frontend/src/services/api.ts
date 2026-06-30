import axios, { AxiosError, AxiosInstance } from 'axios';
import { storage } from '../utils/storage';

const api: AxiosInstance = axios.create({
  baseURL: '/api/v1',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use((config) => {
  const token = storage.getToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    if (error.response?.status === 401) {
      storage.clear();
      window.location.href = '/login';
    }
    
    const errorMessage = error.response?.data as any;
    if (errorMessage?.detail) {
      error.message = errorMessage.detail;
    } else if (errorMessage?.message) {
      error.message = errorMessage.message;
    }
    
    return Promise.reject(error);
  }
);

export default api;