import type { AxiosResponse } from "axios";
import api from "../api/client";
import type { Booking } from "../types/booking"; // إذا ما عندك type احذفها وخلي Booking = any

const BOOKING_BASE = "/booking"; // عدّلها حسب مسار الكنترولر
const ROOM_BASE = "/room";       // عدّلها حسب مسار الكنترولر

export type DashboardSummary = {
  totalBookings: number;
  lastBookings: Booking[];
  occupancyPercent: number;
  availableNum: number;
  occupiedNum: number;
  maintenanceNum: number;
  reservedNum: number;
  totalNum: number;
};

const dashboardService = {
  // Booking
  getTotalBookings: (startDate: string, endDate: string) =>
    api
      .get<number>(`${BOOKING_BASE}/get/total-bookings`, { params: { startDate, endDate } })
      .then((r: AxiosResponse<number>) => r.data),

  getLastBookings: () =>
    api
      .get<Booking[]>(`${BOOKING_BASE}/get/last-bookings`)
      .then((r: AxiosResponse<Booking[]>) => r.data),

  // Room counts
  getAvailableNum: () =>
    api.get<number>(`${ROOM_BASE}/get/available`).then((r: AxiosResponse<number>) => r.data),

  getOccupiedNum: () =>
    api.get<number>(`${ROOM_BASE}/get/occupied`).then((r: AxiosResponse<number>) => r.data),

  getMaintenanceNum: () =>
    api.get<number>(`${ROOM_BASE}/get/maintenance`).then((r: AxiosResponse<number>) => r.data),

  getReservedNum: () =>
    api.get<number>(`${ROOM_BASE}/get/reserved`).then((r: AxiosResponse<number>) => r.data),

  getTotalNum: () =>
    api.get<number>(`${ROOM_BASE}/get/total`).then((r: AxiosResponse<number>) => r.data),

  getOccupancyPercent: (startDate: string, endDate: string) =>
    api
      .get<number>(`${ROOM_BASE}/get/occupancy-percent`, { params: { startDate, endDate } })
      .then((r: AxiosResponse<number>) => r.data),

  // كل الداشبورد مرة وحدة من عدة endpoints
  getSummary: async (startDate: string, endDate: string): Promise<DashboardSummary> => {
    const [
      totalBookings,
      lastBookings,
      occupancyPercent,
      availableNum,
      occupiedNum,
      maintenanceNum,
      reservedNum,
      totalNum,
    ] = await Promise.all([
      dashboardService.getTotalBookings(startDate, endDate),
      dashboardService.getLastBookings(),
      dashboardService.getOccupancyPercent(startDate, endDate),
      dashboardService.getAvailableNum(),
      dashboardService.getOccupiedNum(),
      dashboardService.getMaintenanceNum(),
      dashboardService.getReservedNum(),
      dashboardService.getTotalNum(),
    ]);

    return {
      totalBookings,
      lastBookings,
      occupancyPercent,
      availableNum,
      occupiedNum,
      maintenanceNum,
      reservedNum,
      totalNum,
    };
  },
};

export default dashboardService;