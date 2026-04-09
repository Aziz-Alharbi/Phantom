export interface Subscription {
  id: number;
  hotelId: number;
  plan: 'STARTER' | 'PROFESSIONAL' | 'ENTERPRISE';
  status: 'TRIAL' | 'ACTIVE' | 'EXPIRED' | 'CANCELLED';
  billingCycle: 'MONTHLY' | 'YEARLY';
  price: number;
  startDate: string;
  endDate: string;
  nextBillingDate?: string;
  trialDaysRemaining: number;
}
 
export type SubscriptionPayload = Omit<Subscription, 'id'>;
export type SubscriptionStatus = Subscription["status"];
