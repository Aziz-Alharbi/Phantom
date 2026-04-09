export interface tasks {
  id: string;
  hotelId: number;
  title: string;
  description: string;
  category: "PLUMBING" | "ELECTRICAL" | "HVAC" | "CARPENTRY" | "CLEANING" | "APPLIANCE" | "STRUCTURAL" | "FURNITURE" | "OTHER";
  location: string;
  priority: "LOW" | "MEDIUM" | "HIGH" | "URGENT";
  status: "PENDING" | "IN_PROGRESS" | "COMPLETED" | "CANCELLED";
  assignedTo?: number;
  contractId?: number;
  reportedBy?: string;
  createdAt?: string;
  updatedAt?: string;
}

export type TaskPayload = Omit<tasks, 'id'>;
export type TaskPriority = tasks["priority"];
export type TaskStatus = tasks["status"];
export type TaskCategory = tasks["category"];