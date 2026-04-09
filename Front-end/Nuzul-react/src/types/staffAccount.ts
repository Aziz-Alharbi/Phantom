export type StaffCreateDTO = {
  firstName: string;
  lastName: string;
  phone?: string;
  email: string;
  employeeId: string;
  password: string;
  roleId: number;
};

export type StaffResponseDTO = {
  id: number;
  firstName: string;
  lastName: string;
  phone?: string;
  email: string;
  employeeId: string;
  status: 'ACTIVE' | 'INACTIVE';
  role?: { id: number; name: string };
};
