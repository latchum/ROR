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

// Add response interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('API Error:', error.response?.data || error.message);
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