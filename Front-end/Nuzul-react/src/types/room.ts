export interface Room {
  id: string;
  hotelId: number;
  number: string;
  roomTypeId: number; // ✅ بدل type
  status: 'available' | 'occupied' | 'maintenance' | 'reserved' | 'soon';
  floor: number;
  price: number;
  amenities: string[];
  capacity: number;
}

export type RoomPayload = Omit<Room, 'id'>;
export type RoomStatus = Room["status"];
