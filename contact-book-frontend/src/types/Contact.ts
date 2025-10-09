export interface Contact {
  id: number;
  first_name: string;
  last_name: string;
  email: string;
  phone?: string;
  notes?: string;
  created_at: string;
  updated_at: string;
}

export interface ContactFormData {
  first_name: string;
  last_name: string;
  email: string;
  phone?: string;
  notes?: string;
}

export interface ContactsResponse {
  contacts: Contact[];
  meta: {
    total_pages: number;
    current_page: number;
    total_count: number;
  };
}

export interface ApiError {
  error?: string;
  errors?: string[];
}