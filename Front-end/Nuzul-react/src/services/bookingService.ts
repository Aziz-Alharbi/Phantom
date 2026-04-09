import type { AxiosResponse } from "axios";
import api from "../api/client";
import type { BookingResponse, BookingDTO, ServerBookingPayload, BookingPayload } from "../types/booking";

const bookingService = {
  getAll: () =>
    api
      .get<any>("/booking/getAll")
      .then((r: AxiosResponse<any>) => {
        // Handle both array and wrapped response
        return Array.isArray(r.data) ? r.data : r.data?.data || r.data?.content || [];
      }),

  getById: (id: number) =>
    api
      .get<BookingResponse>(`/booking/get/${id}`)
      .then((r: AxiosResponse<BookingResponse>) => r.data),

  // create: (payload: BookingDTO | ServerBookingPayload) =>
  //   api
  //     .post<{ message: string }>("/booking/create-payment", payload)
  //     .then((r: AxiosResponse<{ message: string }>) => r.data),

  create: (payload: BookingDTO | ServerBookingPayload) =>
    api
      .post<{ message: string }>("/booking/create-payment", payload)
      .then((r: AxiosResponse<{ message: string }>) => r.data),

  payBooking: (id: number) =>
    api
      .post<{ message: string }>(`/booking/pay/${id}`)
      .then((r: AxiosResponse<{ message: string }>) => r.data),

  checkIn: (id: number) =>
    api
      .put<{ message: string }>(`/booking/check-in/${id}`)
      .then((r: AxiosResponse<{ message: string }>) => r.data),

  checkOut: (id: number) =>
    api
      .put<{ message: string }>(`/booking/check-out/${id}`)
      .then((r: AxiosResponse<{ message: string }>) => r.data),

  update: (id: number, payload: Partial<BookingDTO> | Partial<ServerBookingPayload>) =>
    api
      .put<{ message: string }>(`/booking/update/${id}`, payload)
      .then((r: AxiosResponse<{ message: string }>) => r.data),

  remove: (id: number) =>
    api
      .delete<{ message: string }>(`/booking/delete/${id}`)
      .then((r: AxiosResponse<{ message: string }>) => r.data),
};

export default bookingService;

// ✅ هذا الـ named export اللي بتستورده بـ { }
export function mapUiToDto(ui: BookingPayload | Partial<BookingPayload>): ServerBookingPayload {
  const hotelId = (ui as any).hotelId ? Number((ui as any).hotelId) : 0;
  const roomId = (ui as any).roomId ? Number((ui as any).roomId) : 0;
  const guestId = (ui as any).guestId ? Number((ui as any).guestId) : undefined;

  return {
    hotelId,
    roomId,
    guestId,
    numberOfGuests: (ui as any).numberOfGuests ?? (ui as any).guests ?? 1,
    checkInDate: (ui as any).checkInDate ?? (ui as any).checkIn,
    checkOutDate: (ui as any).checkOutDate ?? (ui as any).checkOut,
    status: (ui as any).status
      ? (String((ui as any).status).toUpperCase().replace(/-/g, "_") as ServerBookingPayload["status"])
      : undefined,
    source: (ui as any).source
      ? (String((ui as any).source).toUpperCase().replace(/-/g, "_") as ServerBookingPayload["source"])
      : undefined,
    paymentStatus: (ui as any).paymentStatus
      ? (((ui as any).paymentStatus === "partial" ? "PARTIALLY_PAID" : String((ui as any).paymentStatus).toUpperCase()) as ServerBookingPayload["paymentStatus"])
      : undefined,
    totalAmount: (ui as any).totalAmount ?? 0,
    discount: (ui as any).discount,
    notes: (ui as any).notes,
  };
}
