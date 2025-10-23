// API service layer - will be connected to Supabase
import { Product, Category } from '../types';
import { ProductFormData, Order, DashboardStats } from '../types/admin';

// Mock data for development - replace with Supabase calls
export const apiService = {
  // Products
  async getProducts(): Promise<Product[]> {
    // Mock implementation - replace with Supabase query
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve([]);
      }, 1000);
    });
  },

  async createProduct(data: ProductFormData): Promise<Product> {
    // Mock implementation - replace with Supabase insert
    return new Promise((resolve) => {
      setTimeout(() => {
        const newProduct: Product = {
          id: Date.now().toString(),
          ...data,
          image: data.images[0] || '',
          rating: 0,
          reviews: 0
        };
        resolve(newProduct);
      }, 1000);
    });
  },

  async updateProduct(id: string, data: ProductFormData): Promise<Product> {
    // Mock implementation - replace with Supabase update
    return new Promise((resolve) => {
      setTimeout(() => {
        const updatedProduct: Product = {
          id,
          ...data,
          image: data.images[0] || '',
          rating: 4.5,
          reviews: 10
        };
        resolve(updatedProduct);
      }, 1000);
    });
  },

  async deleteProduct(id: string): Promise<void> {
    // Mock implementation - replace with Supabase delete
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve();
      }, 500);
    });
  },

  // Orders
  async getOrders(): Promise<Order[]> {
    // Mock implementation - replace with Supabase query
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve([]);
      }, 1000);
    });
  },

  async updateOrderStatus(id: string, status: Order['status']): Promise<void> {
    // Mock implementation - replace with Supabase update
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve();
      }, 500);
    });
  },

  // Dashboard Stats
  async getDashboardStats(): Promise<DashboardStats> {
    // Mock implementation - replace with Supabase aggregation queries
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          totalProducts: 156,
          totalOrders: 89,
          totalRevenue: 234500,
          totalCustomers: 67,
          pendingOrders: 12,
          lowStockProducts: 5
        });
      }, 1000);
    });
  },

  // Categories
  async getCategories(): Promise<Category[]> {
    // Mock implementation - replace with Supabase query
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve([]);
      }, 1000);
    });
  },

  async createCategory(data: Omit<Category, 'id'>): Promise<Category> {
    // Mock implementation - replace with Supabase insert
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          id: Date.now().toString(),
          ...data
        });
      }, 1000);
    });
  }
};
