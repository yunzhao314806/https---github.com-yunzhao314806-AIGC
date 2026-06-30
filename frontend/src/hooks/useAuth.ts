import { useState, useEffect, useCallback } from 'react';
import { storage } from '../utils/storage';
import { userService } from '../services/user';
import { Token, User } from '../types';

interface AuthState {
  user: User | null;
  token: string | null;
  isLoading: boolean;
  isAuthenticated: boolean;
}

export const useAuth = () => {
  const [authState, setAuthState] = useState<AuthState>({
    user: null,
    token: storage.getToken(),
    isLoading: true,
    isAuthenticated: false,
  });

  useEffect(() => {
    const token = storage.getToken();
    const user = storage.getUser();
    
    if (token && user) {
      setAuthState(prev => ({
        ...prev,
        user,
        token,
        isLoading: false,
        isAuthenticated: true,
      }));
    } else {
      setAuthState(prev => ({
        ...prev,
        isLoading: false,
      }));
    }
  }, []);

  const login = useCallback(async (email: string, password: string): Promise<void> => {
    try {
      const token: Token = await userService.login({ email, password });
      storage.setToken(token.access_token);
      
      const user: User = await userService.getCurrentUser();
      storage.setUser(user);
      
      setAuthState({
        user,
        token: token.access_token,
        isLoading: false,
        isAuthenticated: true,
      });
    } catch (error) {
      throw error;
    }
  }, []);

  const register = useCallback(async (email: string, password: string, name: string): Promise<void> => {
    try {
      const user: User = await userService.register({ email, password, name });
      
      const token: Token = await userService.login({ email, password });
      storage.setToken(token.access_token);
      storage.setUser(user);
      
      setAuthState({
        user,
        token: token.access_token,
        isLoading: false,
        isAuthenticated: true,
      });
    } catch (error) {
      throw error;
    }
  }, []);

  const logout = useCallback(() => {
    storage.clear();
    setAuthState({
      user: null,
      token: null,
      isLoading: false,
      isAuthenticated: false,
    });
  }, []);

  return {
    ...authState,
    login,
    register,
    logout,
  };
};