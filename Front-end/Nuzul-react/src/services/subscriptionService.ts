import type { AxiosResponse } from "axios";
import api from "../api/client";
import type { Subscription, SubscriptionPayload } from "../types/subscription";

const subscriptionService = {
  getAll: () => api.get<Subscription[]>("/subscriptions/getAll").then((r: AxiosResponse<Subscription[]>) => r.data),
  getById: (id: string) => api.get<Subscription>(`/subscriptions/get/${id}`).then((r: AxiosResponse<Subscription>) => r.data),
  create: (payload: SubscriptionPayload) => api.post<Subscription>("/subscriptions", payload).then((r: AxiosResponse<Subscription>) => r.data),
  update: (id: string, payload: Partial<SubscriptionPayload>) => api.put<Subscription>(`/subscriptions/update/${id}`, payload).then((r: AxiosResponse<Subscription>) => r.data),
  remove: (id: string) => api.delete<{ success: boolean }>(`/subscriptions/delete/${id}`).then((r: AxiosResponse<{ success: boolean }>) => r.data),
};

export default subscriptionService;
