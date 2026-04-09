import type { AxiosResponse } from "axios";
import api from "../api/client";
import type { Contract, ContractPayload, ContractStatus } from "../types/contract";

const contractService = {
  getAll: () => api.get<Contract[]>("/contract/getAll").then((r: AxiosResponse<Contract[]>) => r.data),
  getByHotel: (hotelId: number) => api.get<Contract[]>(`/contract/hotel/${hotelId}`).then((r: AxiosResponse<Contract[]>) => r.data),
  getById: (id: string) => api.get<Contract>(`/contract/get/${id}`).then((r: AxiosResponse<Contract>) => r.data),
  create: (payload: ContractPayload) => api.post<Contract>("/contract/add", payload).then((r: AxiosResponse<Contract>) => r.data),
  update: (id: string, payload: ContractPayload) =>
  api.put<Contract>(`/contract/update/${id}`, payload)
     .then(r => r.data),

  remove: (id: string) => api.delete<{ success: boolean }>(`/contract/delete/${id}`).then((r: AxiosResponse<{ success: boolean }>) => r.data),
};

export default contractService;
