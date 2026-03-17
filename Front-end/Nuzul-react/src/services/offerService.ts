import type { AxiosResponse } from "axios";
import api from "../api/client";
import type { Offer, OfferPayload } from "../types/offer";

const offerService = {
  getAll: () => api.get<Offer[]>("/offer/getAll").then((r: AxiosResponse<Offer[]>) => r.data),
  getById: (id: string) => api.get<Offer>(`/offer/get/${id}`).then((r: AxiosResponse<Offer>) => r.data),
  create: (payload: OfferPayload) => api.post<Offer>("/offer/add", payload).then((r: AxiosResponse<Offer>) => r.data),
  update: (id: string, payload: Partial<OfferPayload>) => api.put<Offer>(`/offer/update/${id}`, payload).then((r: AxiosResponse<Offer>) => r.data),
  remove: (id: string) => api.delete<{ success: boolean }>(`/offer/delete/${id}`).then((r: AxiosResponse<{ success: boolean }>) => r.data),
};

export default offerService;
