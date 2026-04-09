import type { AxiosResponse } from "axios";
import api from "../api/client";

export interface LoginPayload {
  email: string;
  password: string;
}

export interface RegisterPayload {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  phone: string;
}

export interface AuthResponse {
  token: string;
  userId: number;
  role: string;
  hotelId: number | null;
  currency: string | null;
  permissions: string[];
  isAdmin?: boolean;
}


const authService = {
  // Login with email and password (for owners and staff)
  

      login: (email: string, password: string, employeeId?: string, hotelId?: number) =>
  api.post<AuthResponse>("/users/login", { email, password, employeeId, hotelId })
    .then((r: AxiosResponse<AuthResponse>) => {
    console.log("login response", r.data);

      if (r.data.token) {
        localStorage.setItem("token", r.data.token);
        localStorage.setItem("userId", r.data.userId.toString());
        localStorage.setItem("role", r.data.role);
        localStorage.setItem("hotelId", String(r.data.hotelId));
        if (r.data.currency) localStorage.setItem("currency", r.data.currency);
        if (r.data.permissions) localStorage.setItem("permissions", JSON.stringify(r.data.permissions));
        if (r.data.isAdmin) localStorage.setItem("isAdmin", "true");
        else localStorage.removeItem("isAdmin");
      }
      return r.data;
    }),


  // Register new user
  
      register: (payload: RegisterPayload) =>
  api.post<AuthResponse>("/users/register", payload)
    .then((r: AxiosResponse<AuthResponse>) => {
      if (r.data.token) {
        localStorage.setItem("token", r.data.token);
        localStorage.setItem("userId", r.data.userId.toString());
        localStorage.setItem("role", r.data.role);
        localStorage.setItem("hotelId", String(r.data.hotelId));
        if (r.data.currency) localStorage.setItem("currency", r.data.currency);
      }
      return r.data;
    }),


  logout: () => {
  localStorage.removeItem("token");
  localStorage.removeItem("userId");
  localStorage.removeItem("role");
  localStorage.removeItem("hotelId");
  localStorage.removeItem("currency");
  localStorage.removeItem("permissions");
  localStorage.removeItem("isAdmin");
  return Promise.resolve();
},

  getCurrentUser: () => {
    const user = localStorage.getItem("user");
    return user ? JSON.parse(user) : null;
  },

  isAuthenticated: () => {
    return !!localStorage.getItem("token");
  },

  getToken: () => {
    return localStorage.getItem("token");
  },
};

export default authService;
