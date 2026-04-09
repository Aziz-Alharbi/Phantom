export interface User {
  id: string;
  firstName: string;
  lastName: string;
  name: string;
  email: string;
  phone?: string;
  role: string;
  status: 'active' | 'inactive' | 'suspended';
  joinDate: string;
  lastLogin?: string;
}

export type UserPayload = Omit<User, 'id'> & { password?: string };
export type UserRole = User["role"];
export type UserStatus = User["status"];
