import { create } from 'zustand';
import { UsersState } from '@/types';
import { usersAPI } from '@/lib/api';
import type { AxiosError } from 'axios';

// Caching strategy:
// 1. Cache key is based on query parameters (limit, skip, search)
// 2. Check cache before making API calls
// 3. Cache results to reduce API calls and improve performance
// 4. Cache expires on page reload (memory cache)
// This strategy is useful because:
// - Reduces network requests
// - Provides instant data for repeated queries
// - Improves user experience with faster load times

export const useUsersStore = create<UsersState>((set, get) => ({
  users: [],
  selectedUser: null,
  total: 0,
  skip: 0,
  limit: 10,
  searchQuery: '',
  isLoading: false,
  error: null,
  cachedUsers: {},

  fetchUsers: async (params) => {
    const { limit = 10, skip = 0, search = '' } = params;
    const { cachedUsers } = get();
    
    // Create cache key
    const cacheKey = `${limit}-${skip}-${search}`;
    
    // Check cache first
    if (cachedUsers[cacheKey]) {
      const cached = cachedUsers[cacheKey];
      set({ 
        users: cached.users, 
        total: cached.total, 
        skip, 
        limit, 
        searchQuery: search,
        isLoading: false 
      });
      return;
    }

    set({ isLoading: true, error: null });

    try {
      let response;
      if (search) {
        response = await usersAPI.searchUsers(search);
        // Note: Search API might not support pagination, handle accordingly
        set({ users: response.data.users, total: response.data.total });
      } else {
        response = await usersAPI.getUsers(limit, skip);
        set({ users: response.data.users, total: response.data.total });
      }

      // Cache the result
      set((state) => ({
        cachedUsers: {
          ...state.cachedUsers,
          [cacheKey]: { users: response.data.users, total: response.data.total }
        },
        skip,
        limit,
        searchQuery: search,
        isLoading: false
      }));
    } catch (error: unknown) {
      const axiosError = error as AxiosError<{ message?: string }>;
      set({
        error: axiosError.response?.data?.message || axiosError.message || 'Failed to fetch users',
        isLoading: false,
      });
    }
  },

  fetchUserById: async (id: number) => {
    set({ isLoading: true, error: null });
    try {
      const response = await usersAPI.getUserById(id);
      set({ selectedUser: response.data, isLoading: false });
    } catch (error: unknown) {
      const axiosError = error as AxiosError<{ message?: string }>;
      set({
        error: axiosError.response?.data?.message || axiosError.message || 'Failed to fetch user',
        isLoading: false,
      });
    }
  },

  clearSelectedUser: () => set({ selectedUser: null }),
}));