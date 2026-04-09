import type { AxiosResponse } from "axios";
import api from "../api/client";
import type { User, UserPayload } from "../types/user";

const userService = {
  getAll: () => api.get<User[]>("/users").then((r: AxiosResponse<User[]>) => r.data),
  getById: (id: string | number) => api.get<User>(`/users/${id}`).then((r: AxiosResponse<User>) => r.data),
  create: (payload: UserPayload) => api.post<User>("/users", payload).then((r: AxiosResponse<User>) => r.data),
  update: (id: string | number, payload: Partial<UserPayload>) => api.put<User>(`/users/update/${id}`, payload).then((r: AxiosResponse<User>) => r.data),
  remove: (id: string | number) => api.delete<{ success: boolean }>(`/users/${id}`).then((r: AxiosResponse<{ success: boolean }>) => r.data),
};

export default userService;
