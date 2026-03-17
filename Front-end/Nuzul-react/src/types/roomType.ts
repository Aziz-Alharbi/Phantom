export interface Pricing {
  id: string;
  hotelId: number; 
  code: string;
  description: string;
 basePricePerNight: number;
 // peakMultiplier: number;  // مثال 1.2
 // lowDemandDiscountPercent: number; // مثال 15
}

export type PricingPayload = Omit<Pricing, 'id'>;
