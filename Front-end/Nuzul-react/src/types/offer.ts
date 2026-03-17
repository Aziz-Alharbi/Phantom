export interface Offer {
   id: string;
  title: string;
  description: string;
  discountType: 'PERCENTAGE' | 'FIXED';
  discountValue: number;
  applicableRoomTypes: RoomType[];
  startDate: string;
  endDate: string;
  status: 'ACTIVE' | 'INACTIVE';
}



export type OfferPayload = Omit<Offer, 'id'>;
export type RoomType = 'SINGLE' | 'DOUBLE' | 'SUITE' | 'DELUXE';
