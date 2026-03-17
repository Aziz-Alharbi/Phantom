export interface tasks {
  id: string;
  hotelId: number;
  title: string;
  description: string;
  category: "PLUMBING" | "ELECTRICAL" | "HVAC" | "APPLIANCE" | "FURNITURE" | "OTHER";
  location: string;
  priority: "LOW" | "MEDIUM" | "HIGH";
  status: "PENDING" | "IN_PROGRESS" | "COMPLETED" | "CANCELLED";
  assignedTo?: number;
  reportedBy?: string;
  // createdAt: string;
  // completedAt?: string;
}

export type TaskPayload = Omit<tasks, 'id'>;
export type TaskPriority = tasks["priority"];
export type TaskStatus = tasks["status"];
export type TaskCategory = tasks["category"];