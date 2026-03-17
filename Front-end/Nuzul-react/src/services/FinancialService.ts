import type { AxiosResponse } from "axios";
import api from "../api/client";
import type { Financial, FinancialPayload } from "../types/financial";

const financialService = {
  getAll: () => api.get<Financial[]>("/financial/getAll").then((r: AxiosResponse<Financial[]>) => r.data),
  getById: (id: string) => api.get<Financial>(`/financial/get/${id}`).then((r: AxiosResponse<Financial>) => r.data),
  create: (payload: FinancialPayload) => api.post<Financial>("/financial/add", payload).then((r: AxiosResponse<Financial>) => r.data),
  update: (id: string, payload: Partial<FinancialPayload>) => api.put<Financial>(`/financial/update/${id}`, payload).then((r: AxiosResponse<Financial>) => r.data),
  remove: (id: string) => api.delete<{ success: boolean }>(`/financial/delete/${id}`).then((r: AxiosResponse<{ success: boolean }>) => r.data),
};

export default financialService;
