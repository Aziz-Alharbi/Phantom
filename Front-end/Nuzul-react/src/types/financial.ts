export interface Financial {
  id: string;
  type: 'income' | 'expense';
  category: string;
  amount: number;
  description: string;
  date: string;
  reference?: string;
  status: 'pending' | 'completed' | 'cancelled';
}

export type FinancialPayload = Omit<Financial, 'id'>;
export type FinancialType = Financial["type"];
export type FinancialStatus = Financial["status"];
