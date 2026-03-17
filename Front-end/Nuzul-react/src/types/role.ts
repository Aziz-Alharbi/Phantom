import type { Navigation } from "./navigation";

export interface Role {
  id: number;
  name: string;
  description?: string;
  navigationIds?: number[]; // للـ create/update
  navigations?: Navigation[]; // لو الباك يرجّعها
}
export interface RoleCreateDTO {
  name: string;
  description?: string;
  navigationIds: number[];
}