export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  role: string;
  status: 'active' | 'inactive' | 'suspended';
  joinDate: string;
  lastLogin?: string;
}

export type UserPayload = Omit<User, 'id'>;
export type UserRole = User["role"];
export type UserStatus = User["status"];
