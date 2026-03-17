import type { AxiosResponse } from "axios";
import api from "../api/client";
import type { User, UserPayload } from "../types/user";

const userService = {
  getAll: () => api.get<User[]>("/users").then((r: AxiosResponse<User[]>) => r.data),
  getById: (id: string) => api.get<User>(`/users/${id}`).then((r: AxiosResponse<User>) => r.data),
  create: (payload: UserPayload) => api.post<User>("/users", payload).then((r: AxiosResponse<User>) => r.data),
  update: (id: string, payload: Partial<UserPayload>) => api.put<User>(`/users/${id}`, payload).then((r: AxiosResponse<User>) => r.data),
  remove: (id: string) => api.delete<{ success: boolean }>(`/users/${id}`).then((r: AxiosResponse<{ success: boolean }>) => r.data),
};

export default userService;
