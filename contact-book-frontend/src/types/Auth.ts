export interface User {
  id: number;
  email: string;
  created_at: string;
  contacts_count: number;
}

export interface LoginFormData {
  email: string;
  password: string;
}

export interface RegisterFormData {
  email: string;
  password: string;
  password_confirmation: string;
}

export interface AuthResponse {
  user: User;
  token?: string;
  message: string;
}

export interface AuthError {
  error?: string;
  errors?: string[];
}