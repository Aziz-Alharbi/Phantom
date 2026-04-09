import type { AxiosResponse } from "axios";
import api from "../api/client";
import type { Hotel, HotelUpdatePayload } from "../types/hotel";

const hotelService = {
  getById: (id: string | number) => api.get<Hotel>(`/hotel/get/${id}`).then((r: AxiosResponse<Hotel>) => r.data),
  update: (id: string | number, payload: Partial<HotelUpdatePayload>) => api.put<Hotel>(`/hotel/update/${id}`, payload).then((r: AxiosResponse<Hotel>) => r.data),
};

export default hotelService;
