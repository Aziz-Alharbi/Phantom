import type { AxiosResponse } from "axios";
import api from "../api/client";
import type { RoomPayload } from "../types/room";

export type RoomResponse = {
  id: number;
  hotelId: number;
  roomNumber: string;
  roomTypeId: number;
  floor: number;
  capacity: number;
  pricePerNight: number;
  imageUrl?: string;
};

export type RoomDTO = Omit<RoomResponse, "id">;

const roomService = {
  getAll: () =>
    api.get<any>("/room/getAll").then((r: AxiosResponse<any>) => {
      // Handle both array and wrapped response
      return Array.isArray(r.data) ? r.data : r.data?.data || r.data?.content || [];
    }),

  getById: (id: number) =>
    api.get<RoomResponse>(`/room/get/${id}`).then((r: AxiosResponse<RoomResponse>) => r.data),

  create: (payload: RoomDTO) =>
    api.post<{ message: string }>("/room/add", payload).then((r: AxiosResponse<{ message: string }>) => r.data),

  update: (id: number, payload: Partial<RoomDTO>) =>
    api.put<{ message: string }>(`/room/update/${id}`, payload).then((r: AxiosResponse<{ message: string }>) => r.data),

  remove: (id: number) =>
    api.delete<{ message: string }>(`/room/delete/${id}`).then((r: AxiosResponse<{ message: string }>) => r.data),

  //   getAll: () => api.get("/room/getAll").then(r => r.data),
  // getById: (id: number) => api.get(`/room/get/${id}`).then(r => r.data),
  // create: (payload: any) => api.post("/room/add", payload).then(r => r.data),
  // update: (id: number, payload: any) => api.put(`/room/update/${id}`, payload).then(r => r.data),
  // remove: (id: number) => api.delete(`/room/delete/${id}`).then(r => r.data),
};

export default roomService;

export function mapUiRoomToDto(ui: RoomPayload | Partial<RoomPayload>): RoomDTO {
  return {
    hotelId: (ui as any).hotelId,
    roomNumber: (ui as any).number,                 // UI number -> DTO roomNumber
    roomTypeId: (ui as any).roomTypeId, // roomTypeId from UI
    floor: (ui as any).floor,
    capacity: (ui as any).capacity,
    pricePerNight: Number((ui as any).price),       // UI price -> DTO pricePerNight
    imageUrl: (ui as any).imageUrl,
  };
}
