import type { AxiosResponse } from "axios";
import api from "../api/client";
import type { Camera, CameraPayload } from "../types/camera";

const cameraService = {
  getAll: () => api.get<Camera[]>("/camera/getAll").then((r: AxiosResponse<Camera[]>) => r.data),
  getById: (id: string) => api.get<Camera>(`/camera/get/${id}`).then((r: AxiosResponse<Camera>) => r.data),
  create: (payload: CameraPayload) => api.post<Camera>("/camera/add", payload).then((r: AxiosResponse<Camera>) => r.data),
  update: (id: string, payload: Partial<CameraPayload>) => api.put<Camera>(`/camera/update/${id}`, payload).then((r: AxiosResponse<Camera>) => r.data),
  remove: (id: string) => api.delete<{ success: boolean }>(`/camera/delete/${id}`).then((r: AxiosResponse<{ success: boolean }>) => r.data),
};

export default cameraService;
