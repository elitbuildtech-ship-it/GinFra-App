import type { ResultSetHeader, RowDataPacket } from "mysql2";
import { getPool } from "../config/database";
import type { InventoryStatus } from "../models/types";

interface InventoryRow extends RowDataPacket {
  id: number;
  name: string;
  category: string | null;
  quantity: number;
  unit: string | null;
  location: string;
  status: InventoryStatus;
  last_updated: Date;
  added_by: number;
  added_by_name: string | null;
}

export interface InventoryInput {
  name: string;
  category?: string;
  quantity: number;
  unit?: string;
  location: string;
  status?: InventoryStatus;
  added_by: number;
}

export async function listInventory(status?: string) {
  const params: unknown[] = [];
  const where = status ? "WHERE i.status = ?" : "";
  if (status) params.push(status);
  const [rows] = await getPool().execute<InventoryRow[]>(
    `SELECT i.*, u.name AS added_by_name FROM inventory i LEFT JOIN users u ON u.id = i.added_by ${where} ORDER BY i.last_updated DESC, i.id DESC`,
    params,
  );
  return rows;
}

export async function createInventoryItem(input: InventoryInput) {
  const [result] = await getPool().execute<ResultSetHeader>(
    "INSERT INTO inventory (name, category, quantity, unit, location, status, added_by) VALUES (?, ?, ?, ?, ?, ?, ?)",
    [input.name, input.category ?? null, input.quantity, input.unit ?? "units", input.location, input.status ?? "in_stock", input.added_by],
  );
  const [rows] = await getPool().execute<InventoryRow[]>(
    "SELECT i.*, u.name AS added_by_name FROM inventory i LEFT JOIN users u ON u.id = i.added_by WHERE i.id = ? LIMIT 1",
    [result.insertId],
  );
  return rows[0];
}
