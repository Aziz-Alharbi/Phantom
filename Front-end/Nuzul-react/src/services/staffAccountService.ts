
import api from '../api/client';
import type { StaffCreateDTO, StaffResponseDTO } from '../types/staffAccount';

const staffAccountService = {
  getAll: (ownerId: number) =>
    api.get<StaffResponseDTO[]>('/staff/getAll', { params: { ownerId } }).then(r => r.data),

  getByHotel: (hotelId: number) =>
    api.get<StaffResponseDTO[]>(`/staff/hotel/${hotelId}`).then(r => r.data),

  getById: (id: number, ownerId: number) =>
    api.get<StaffCreateDTO>(`/staff/get/${id}`, {
      params: { ownerId }
    }).then(r => r.data),

  create: (payload: StaffCreateDTO, ownerId: number) =>
    api.post<StaffCreateDTO>(`/staff/create?ownerId=${ownerId}`, payload, {
      params: { ownerId }
    }).then(r => r.data),

  update: (id: number, payload: Partial<StaffCreateDTO>, ownerId: number) =>
    api.put<StaffCreateDTO>(`/staff/update/${id}`, payload, {
      params: { ownerId }
    }).then(r => r.data),

  remove: (id: number, ownerId: number) =>
    api.delete<{ success: boolean }>(`/staff/delete/${id}`, {
      params: { ownerId }
    }).then(r => r.data),
};

export default staffAccountService;
