export type UserRole = "admin" | "manager" | "agent";
export type LeadStatus = "new" | "contacted" | "visit" | "negotiation" | "closed";
export type VisitStatus = "scheduled" | "completed" | "cancelled";
export type ExpenseStatus = "pending" | "approved" | "rejected";
export type InventoryStatus = "in_stock" | "low_stock" | "out_of_stock";

export interface AuthUser {
  id: number;
  name: string;
  email: string;
  role: UserRole;
}
