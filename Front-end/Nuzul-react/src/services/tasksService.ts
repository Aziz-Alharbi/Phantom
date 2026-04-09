import type { AxiosResponse } from "axios";
import api from "../api/client";
import type { tasks, TaskPayload } from "../types/tasks";

const tasksService = {
  getAll: () => api.get<tasks[]>("/tasks/getAll").then((r: AxiosResponse<tasks[]>) => r.data),
  getById: (id: string) => api.get<tasks>(`/tasks/get/${id}`).then((r: AxiosResponse<tasks>) => r.data),
  create: (payload: TaskPayload) => api.post<tasks>("/tasks/add", payload).then((r: AxiosResponse<tasks>) => r.data),
  update: (id: string, payload: Partial<TaskPayload>) => api.put<tasks>(`/tasks/update/${id}`, payload).then((r: AxiosResponse<tasks>) => r.data),
  getFiltered: (params: any) => api.get<tasks[]>("/tasks/filter", { params }).then((r: AxiosResponse<tasks[]>) => r.data),
  remove: (id: string) => api.delete<{ success: boolean }>(`/tasks/delete/${id}`).then((r: AxiosResponse<{ success: boolean }>) => r.data),
};

export default tasksService;
