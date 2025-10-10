import axios from 'axios';
import type { Contact, ContactFormData, ContactsResponse } from '../types/Contact';

const API_BASE_URL = 'http://localhost:3000/api/v1';

// Create axios instance with default configuration
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add request interceptor to include JWT token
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
    console.error('API Error:', error.response?.data || error.message);
    
    // If we get a 401, clear the auth token and redirect to login
    if (error.response?.status === 401) {
      localStorage.removeItem('authToken');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    
    return Promise.reject(error);
  }
);

export const contactsAPI = {
  // Get all contacts with optional search and pagination
  getContacts: async (page = 1, search = ''): Promise<ContactsResponse> => {
    const params = new URLSearchParams();
    params.append('page', page.toString());
    if (search) params.append('search', search);
    
    const response = await api.get(`/contacts?${params}`);
    return response.data;
  },

  // Get a single contact by ID
  getContact: async (id: number): Promise<Contact> => {
    const response = await api.get(`/contacts/${id}`);
    return response.data;
  },

  // Create a new contact
  createContact: async (contactData: ContactFormData): Promise<Contact> => {
    const response = await api.post('/contacts', { contact: contactData });
    return response.data;
  },

  // Update an existing contact
  updateContact: async (id: number, contactData: ContactFormData): Promise<Contact> => {
    const response = await api.patch(`/contacts/${id}`, { contact: contactData });
    return response.data;
  },

  // Delete a contact
  deleteContact: async (id: number): Promise<void> => {
    await api.delete(`/contacts/${id}`);
  },
};

export default api;