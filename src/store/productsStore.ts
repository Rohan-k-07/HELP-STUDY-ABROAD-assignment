import { create } from 'zustand';
import { ProductsState } from '@/types';
import { productsAPI } from '@/lib/api';
import type { AxiosError } from 'axios';

function normalizeCategory(value: unknown): string | null {
  if (typeof value === 'string') return value;
  if (value && typeof value === 'object') {
    const v = value as Record<string, unknown>;
    if (typeof v.slug === 'string') return v.slug;
    if (typeof v.name === 'string') return v.name;
  }
  return null;
}

export const useProductsStore = create<ProductsState>((set, get) => ({
  products: [],
  selectedProduct: null,
  categories: [],
  total: 0,
  skip: 0,
  limit: 10,
  searchQuery: '',
  selectedCategory: '',
  isLoading: false,
  error: null,
  cachedProducts: {},

  fetchProducts: async (params) => {
    const { limit = 10, skip = 0, search = '', category = '' } = params;
    const { cachedProducts } = get();
    
    // Create cache key
    const cacheKey = `${limit}-${skip}-${search}-${category}`;
    
    // Check cache first
    if (cachedProducts[cacheKey]) {
      const cached = cachedProducts[cacheKey];
      set({ 
        products: cached.products, 
        total: cached.total, 
        skip, 
        limit, 
        searchQuery: search,
        selectedCategory: category,
        isLoading: false 
      });
      return;
    }

    set({ isLoading: true, error: null });

    try {
      let response;
      if (search) {
        response = await productsAPI.searchProducts(search);
      } else if (category) {
        response = await productsAPI.getProductsByCategory(category, limit, skip);
      } else {
        response = await productsAPI.getProducts(limit, skip);
      }

      // Cache the result
      set((state) => ({
        cachedProducts: {
          ...state.cachedProducts,
          [cacheKey]: { products: response.data.products, total: response.data.total }
        },
        products: response.data.products,
        total: response.data.total,
        skip,
        limit,
        searchQuery: search,
        selectedCategory: category,
        isLoading: false
      }));
    } catch (error: unknown) {
      const axiosError = error as AxiosError<{ message?: string }>;
      set({
        error: axiosError.response?.data?.message || axiosError.message || 'Failed to fetch products',
        isLoading: false,
      });
    }
  },

  fetchProductById: async (id: number) => {
    set({ isLoading: true, error: null });
    try {
      const response = await productsAPI.getProductById(id);
      set({ selectedProduct: response.data, isLoading: false });
    } catch (error: unknown) {
      const axiosError = error as AxiosError<{ message?: string }>;
      set({
        error: axiosError.response?.data?.message || axiosError.message || 'Failed to fetch product',
        isLoading: false,
      });
    }
  },

  fetchCategories: async () => {
    try {
      const response = await productsAPI.getCategories();
      const raw = response.data as unknown;
      const normalized =
        Array.isArray(raw)
          ? raw
              .map(normalizeCategory)
              .filter((c): c is string => typeof c === 'string' && c.length > 0)
          : [];
      set({ categories: normalized });
    } catch (error: unknown) {
      const axiosError = error as AxiosError<{ message?: string }>;
      set({ error: axiosError.response?.data?.message || axiosError.message || 'Failed to fetch categories' });
    }
  },

  clearSelectedProduct: () => set({ selectedProduct: null }),
}));