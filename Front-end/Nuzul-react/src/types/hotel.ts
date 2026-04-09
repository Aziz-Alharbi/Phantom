export interface Hotel {
  id: number;
  name: string;
  country: string;
  city: string;
  currency: string;
  timeZone: string;
  totalRooms: number;
  status: 'ACTIVE' | 'SUSPENDED';
  createdAt: string;
}

export interface HotelUpdatePayload {
  name?: string;
  country?: string;
  city?: string;
  currency?: string;
  timeZone?: string;
  totalRooms?: number;
}
