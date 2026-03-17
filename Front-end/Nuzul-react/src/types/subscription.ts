export interface Subscription {
  id: string;
  planName: string;
  type: 'basic' | 'professional' | 'enterprise';
  price: number;
  features: string[];
  duration: number; // in days
  status: 'active' | 'inactive' | 'cancelled';
  startDate: string;
  endDate?: string;
}

export type SubscriptionPayload = Omit<Subscription, 'id'>;
export type SubscriptionType = Subscription["type"];
export type SubscriptionStatus = Subscription["status"];
