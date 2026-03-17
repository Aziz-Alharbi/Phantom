
import api from '../api/client';
import type { Role, RoleCreateDTO } from '../types/role';

const roleService = {
  getAll: () => api.get<Role[]>('/role/getAll').then(r => r.data),
  getById: (id: number) => api.get<Role>(`/role/get/${id}`).then(r => r.data),
  create: (payload: RoleCreateDTO, ownerId: number) =>
  api.post<Role>(`/role/add?ownerId=${ownerId}`, payload).then(r => r.data),

update: (id: number, payload: Partial<RoleCreateDTO>, ownerId: number) =>
  api.put<Role>(`/role/update/${id}?ownerId=${ownerId}`, payload).then(r => r.data),

remove: (id: number, ownerId: number) =>
  api.delete<{ success: boolean }>(`/role/delete/${id}?ownerId=${ownerId}`).then(r => r.data),

};

export default roleService;

