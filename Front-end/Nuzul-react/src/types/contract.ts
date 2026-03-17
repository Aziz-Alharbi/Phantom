export interface Contract {
  id: number;
  hotelId: number; 
  contactPerson: string;
  contactPhone: string;
  contactEmail: string;
  vendorName: string;
  contractType: 'LAUNDRY' | 'CATERING' | 'MAINTENANCE' | 'SECURITY' | 'IT' | 'OTHER';
  description: string;
  startDate: string;
  endDate: string;
  totalValue: number;
  status: "ACTIVE" | "EXPIRING" | "EXPIRED" | "TERMINATED";
  notes?: string;
}

export type ContractPayload = Omit<Contract, 'id'>;
export type ContractStatus = Contract["status"];
