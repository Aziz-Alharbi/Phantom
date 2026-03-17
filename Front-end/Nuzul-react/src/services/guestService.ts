import type { AxiosResponse } from "axios";
import api from "../api/client";
import type { Guest, GuestPayload, GuestStatus } from "../types/guest";


const guestService = {
  getAll: () => api.get<any>("/guest/getAll").then(r => r.data),
  getById: (id: number) => api.get<any>(`/guest/get/${id}`).then(r => r.data),
  create: (payload: any) => api.post("/guest/add", payload).then(r => r.data),
  update: (id: number, payload: any) => api.put(`/guest/update/${id}`, payload).then(r => r.data),
  remove: (id: number) => api.delete<any>(`/guest/delete/${id}`).then(r => r.data),
};
export default guestService;
