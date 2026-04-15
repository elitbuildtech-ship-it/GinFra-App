export type UserRole = "admin" | "manager" | "agent";
export type LeadStatus = "new" | "contacted" | "visit" | "negotiation" | "closed";
export type ExpenseStatus = "pending" | "approved" | "rejected";
export type InventoryStatus = "available" | "sold";

export interface AuthUser {
  id: number;
  name: string;
  email: string;
  role: UserRole;
}
