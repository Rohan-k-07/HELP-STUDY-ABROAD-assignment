export interface User {
    id: number;
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    gender: string;
    company: {
      name: string;
      title: string;
      department: string;
    };
    image?: string;
    address?: {
      address: string;
      city: string;
      state: string;
      postalCode: string;
    };
    bank?: {
      cardNumber: string;
      cardType: string;
    };
  }
  
  export interface Product {
    id: number;
    title: string;
    description: string;
    price: number;
    discountPercentage: number;
    rating: number;
    stock: number;
    brand: string;
    category: string;
    thumbnail: string;
    images: string[];
    dimensions?: {
      width: number;
      height: number;
      depth: number;
    };
    weight?: number;
    warrantyInformation?: string;
    shippingInformation?: string;
  }
  
  export interface AuthState {
    user: User | null;
    token: string | null;
    isLoading: boolean;
    error: string | null;
    login: (username: string, password: string) => Promise<void>;
    logout: () => void;
    initializeAuth: () => void;
  }
  
  export interface UsersState {
    users: User[];
    selectedUser: User | null;
    total: number;
    skip: number;
    limit: number;
    searchQuery: string;
    isLoading: boolean;
    error: string | null;
    cachedUsers: Record<string, { users: User[]; total: number }>;
    fetchUsers: (params: { limit?: number; skip?: number; search?: string }) => Promise<void>;
    fetchUserById: (id: number) => Promise<void>;
    clearSelectedUser: () => void;
  }
  
  export interface ProductsState {
    products: Product[];
    selectedProduct: Product | null;
    categories: string[];
    total: number;
    skip: number;
    limit: number;
    searchQuery: string;
    selectedCategory: string;
    isLoading: boolean;
    error: string | null;
    cachedProducts: Record<string, { products: Product[]; total: number }>;
    fetchProducts: (params: { limit?: number; skip?: number; search?: string; category?: string }) => Promise<void>;
    fetchProductById: (id: number) => Promise<void>;
    fetchCategories: () => Promise<void>;
    clearSelectedProduct: () => void;
  }