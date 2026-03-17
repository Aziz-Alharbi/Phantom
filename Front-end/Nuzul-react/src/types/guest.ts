

export interface Guest {
  id: string;
  name: string;
  email: string;
  phone: string;
  // checkIn: string;
  // checkOut: string;
  roomNumber: string;
  status: 'active' | 'checked-out';
  totalStays: number;
  totalSpent: number;
  notes?: string;
}

export type GuestPayload = Omit<Guest, 'id'>;
export type GuestStatus = Guest["status"];
