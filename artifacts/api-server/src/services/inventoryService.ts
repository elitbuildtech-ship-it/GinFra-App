import type { ResultSetHeader, RowDataPacket } from "mysql2";
import { getPool } from "../config/database";
import type { InventoryStatus } from "../models/types";

interface InventoryRow extends RowDataPacket {
  id: number;
  property_name: string;
  location: string;
  price: number;
  status: InventoryStatus;
  added_by: number;
  added_by_name: string | null;
}

export interface InventoryInput {
  property_name: string;
  location: string;
  price: number;
  status?: InventoryStatus;
  added_by: number;
}

export async function listInventory(status?: string) {
  const params: unknown[] = [];
  const where = status ? "WHERE i.status = ?" : "";
  if (status) params.push(status);
  const [rows] = await getPool().execute<InventoryRow[]>(
    `SELECT i.*, u.name AS added_by_name FROM inventory i LEFT JOIN users u ON u.id = i.added_by ${where} ORDER BY i.id DESC`,
    params,
  );
  return rows;
}

export async function createInventoryItem(input: InventoryInput) {
  const [result] = await getPool().execute<ResultSetHeader>(
    "INSERT INTO inventory (property_name, location, price, status, added_by) VALUES (?, ?, ?, ?, ?)",
    [input.property_name, input.location, input.price, input.status ?? "available", input.added_by],
  );
  const [rows] = await getPool().execute<InventoryRow[]>(
    "SELECT i.*, u.name AS added_by_name FROM inventory i LEFT JOIN users u ON u.id = i.added_by WHERE i.id = ? LIMIT 1",
    [result.insertId],
  );
  return rows[0];
}
