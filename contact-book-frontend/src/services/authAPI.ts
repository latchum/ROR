import axios from 'axios';
import type { LoginFormData, RegisterFormData, AuthResponse, User } from '../types/Auth';

const API_BASE_URL = 'http://localhost:3000/api/v1';

// Create axios instance with default configuration
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add request interceptor to include auth token if available
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('authToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Add response interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('Auth API Error:', error.response?.data || error.message);
    
    // If we get a 401, clear the auth token
    if (error.response?.status === 401) {
      localStorage.removeItem('authToken');
      localStorage.removeItem('user');
    }
    
    return Promise.reject(error);
  }
);

export const authAPI = {
  // User login
  login: async (credentials: LoginFormData): Promise<AuthResponse> => {
    const response = await api.post('/auth/login', credentials);
    
    // Store user data and JWT token in localStorage
    if (response.data.user) {
      localStorage.setItem('user', JSON.stringify(response.data.user));
      if (response.data.token) {
        localStorage.setItem('authToken', response.data.token);
      }
    }
    
    return response.data;
  },

  // User registration
  register: async (userData: RegisterFormData): Promise<AuthResponse> => {
    const response = await api.post('/users', { user: userData });
    
    // Store user data and JWT token after successful registration
    if (response.data.user) {
      localStorage.setItem('user', JSON.stringify(response.data.user));
      if (response.data.token) {
        localStorage.setItem('authToken', response.data.token);
      }
    }
    
    return response.data;
  },

  // User logout
  logout: async (): Promise<void> => {
    try {
      await api.delete('/auth/logout');
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      // Always clear local storage
      localStorage.removeItem('authToken');
      localStorage.removeItem('user');
    }
  },

  // Get current user from localStorage
  getCurrentUser: (): User | null => {
    const userStr = localStorage.getItem('user');
    return userStr ? JSON.parse(userStr) : null;
  },

  // Check if user is authenticated
  isAuthenticated: (): boolean => {
    return !!localStorage.getItem('user');
  },

  // Get user profile
  getProfile: async (userId: number): Promise<{ user: User }> => {
    const response = await api.get(`/users/${userId}`);
    return response.data;
  },

  // Update user profile
  updateProfile: async (userId: number, userData: Partial<RegisterFormData>): Promise<AuthResponse> => {
    const response = await api.put(`/users/${userId}`, { user: userData });
    
    // Update stored user data
    if (response.data.user) {
      localStorage.setItem('user', JSON.stringify(response.data.user));
    }
    
    return response.data;
  },

  // Delete user account
  deleteAccount: async (userId: number): Promise<{ message: string }> => {
    const response = await api.delete(`/users/${userId}`);
    
    // Clear local storage after account deletion
    localStorage.removeItem('authToken');
    localStorage.removeItem('user');
    
    return response.data;
  }
};