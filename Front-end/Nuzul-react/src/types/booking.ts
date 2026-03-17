// Client-side UI booking representation
export interface Booking {
  id: string;
  guestName: string;
  email?: string;
  phone?: string;
  roomNumber: string;
  checkIn: string; // ISO date string (YYYY-MM-DD)
  checkOut: string;
  guests: number;
  status: 'pending' | 'confirmed' | 'checked_in' | 'checked_out' | 'cancelled' | 'no_show';
  source?: 'walk_in' | 'online' | 'phone';
  paymentStatus?: 'unpaid' | 'partial' | 'paid';
  discount?: number;
  totalAmount: number;
  notes?: string;
  createdAt?: string;
  hotelId?: string;
  roomId?: string;
  roomStatus?: string;
  guestId?: string;
}

export type BookingStatus = Booking['status'];

// UI payload used within the frontend when creating/updating via forms
export type BookingPayload = Omit<Booking, 'id'>;

// Server-side payload shape (matches backend BookingDTO)
export type ServerBookingPayload = {
  hotelId: number;
  roomId: number;
  guestId?: number;
  numberOfGuests: number;
  checkInDate: string; // YYYY-MM-DD
  checkOutDate: string;
  status?: "PENDING" | "CONFIRMED" | "CHECKED_IN" | "CHECKED_OUT" | "CANCELLED" | "NO_SHOW";
  source?: "WALK_IN" | "PHONE" | "ONLINE";
  paymentStatus?: "UNPAID" | "PAID" | "PARTIALLY_PAID" | "REFUNDED";
  totalAmount: number | string;
  discount?: number;
  notes?: string;
};

// Server response shape
export type BookingResponse = ServerBookingPayload & { id: number; createdAt: string };

// Alias matching backend DTO name
export type BookingDTO = ServerBookingPayload;
