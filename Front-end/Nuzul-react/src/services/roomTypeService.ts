import type { AxiosResponse } from "axios";
import api from "../api/client";
import type { Pricing, PricingPayload } from "../types/roomType";

const pricingService = {
  getAll: () => api.get<Pricing[]>("/room_type/getAll").then((r: AxiosResponse<Pricing[]>) => r.data),
  getById: (id: string) => api.get<Pricing>(`/room_type/get/${id}`).then((r: AxiosResponse<Pricing>) => r.data),
  create: (payload: PricingPayload) => api.post<Pricing>("/room_type/set", payload).then((r: AxiosResponse<Pricing>) => r.data),
  update: (id: string, payload: Partial<PricingPayload>) => api.put<Pricing>(`/room_type/update/${id}`, payload).then((r: AxiosResponse<Pricing>) => r.data),
  remove: (id: string) => api.delete<{ success: boolean }>(`/room_type/delete/${id}`).then((r: AxiosResponse<{ success: boolean }>) => r.data),
};

export default pricingService;
