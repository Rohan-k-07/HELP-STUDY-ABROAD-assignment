import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import type { AxiosError } from 'axios';
import { AuthState, User } from '@/types';
import { authAPI } from '@/lib/api';

// Zustand was chosen for state management because:
// 1. Simplicity: Minimal boilerplate compared to Redux
// 2. Small footprint: Lightweight bundle size
// 3. Built-in async actions: Easy to handle API calls
// 4. Flexible: Can work with or without middleware
// 5. Perfect for small to medium applications like this one

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      token: null,
      isLoading: false,
      error: null,

      login: async (username: string, password: string) => {
        set({ isLoading: true, error: null });
        try {
          const response = await authAPI.login(username, password);
          const { token, ...user } = response.data;
          
          // Store token in localStorage for API interceptors
          localStorage.setItem('auth_token', token);
          
          set({ 
            user: user as User, 
            token, 
            isLoading: false,
            error: null 
          });
        } catch (error: unknown) {
          const axiosError = error as AxiosError<{ message?: string }>;
          set({ 
            error: axiosError.response?.data?.message || 'Login failed', 
            isLoading: false 
          });
          throw error;
        }
      },

      logout: () => {
        localStorage.removeItem('auth_token');
        set({ user: null, token: null, error: null });
      },

      initializeAuth: () => {
        // Check if we have a stored token and user
        const token = localStorage.getItem('auth_token');
        if (token) {
          // You might want to validate the token here
          // For now, we'll just keep the user data from persisted state
        }
      },
    }),
    {
      name: 'auth-storage',
      storage: createJSONStorage(() => localStorage),
    }
  )
);