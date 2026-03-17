
import api from '../api/client';
import type { Navigation } from '../types/navigation';

const navigationService = {
  getAll: () => api.get<Navigation[]>('/navigation/getAll').then(r => r.data),
  getById: (id: number) => api.get<Navigation>(`/navigation/get/${id}`).then(r => r.data),
  create: (payload: Omit<Navigation, 'id'>) => api.post<Navigation>('/navigation/add', payload).then(r => r.data),
  update: (id: number, payload: Partial<Navigation>) => api.put<Navigation>(`/navigation/update/${id}`, payload).then(r => r.data),
  remove: (id: number) => api.delete<{ success: boolean }>(`/navigation/delete/${id}`).then(r => r.data),
};

export default navigationService;
