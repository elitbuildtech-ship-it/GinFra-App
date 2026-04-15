import type { ResultSetHeader, RowDataPacket } from "mysql2";
import { getPool } from "../config/database";
import type { PaginationOptions } from "../utils/pagination";

interface ClientRow extends RowDataPacket {
  id: number;
  name: string;
  phone: string;
  email: string | null;
  linked_lead_id: number | null;
  lead_name: string | null;
}

interface CountRow extends RowDataPacket {
  total: number;
}

export interface ClientInput {
  name: string;
  phone: string;
  email?: string;
  linked_lead_id?: number;
}

function whereClause(search?: string) {
  if (!search) return { sql: "", params: [] as unknown[] };
  const term = `%${search}%`;
  return {
    sql: "WHERE c.name LIKE ? OR c.phone LIKE ? OR c.email LIKE ?",
    params: [term, term, term] as unknown[],
  };
}

export async function listClients(search: string | undefined, pagination: PaginationOptions) {
  const where = whereClause(search);
  const [rows] = await getPool().execute<ClientRow[]>(
    `SELECT c.*, l.name AS lead_name FROM clients c LEFT JOIN leads l ON l.id = c.linked_lead_id ${where.sql} ORDER BY c.id DESC LIMIT ? OFFSET ?`,
    [...where.params, pagination.limit, pagination.offset],
  );
  const [count] = await getPool().execute<CountRow[]>(`SELECT COUNT(*) AS total FROM clients c ${where.sql}`, where.params);
  return { rows, total: count[0].total };
}

export async function createClient(input: ClientInput) {
  const [result] = await getPool().execute<ResultSetHeader>(
    "INSERT INTO clients (name, phone, email, linked_lead_id) VALUES (?, ?, ?, ?)",
    [input.name, input.phone, input.email ?? null, input.linked_lead_id ?? null],
  );
  const [rows] = await getPool().execute<ClientRow[]>(
    "SELECT c.*, l.name AS lead_name FROM clients c LEFT JOIN leads l ON l.id = c.linked_lead_id WHERE c.id = ? LIMIT 1",
    [result.insertId],
  );
  return rows[0];
}
