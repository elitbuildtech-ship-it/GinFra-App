import type { ResultSetHeader, RowDataPacket } from "mysql2";
import { getPool } from "../config/database";
import type { LeadStatus } from "../models/types";
import { ApiError } from "../utils/ApiError";
import type { PaginationOptions } from "../utils/pagination";

interface LeadRow extends RowDataPacket {
  id: number;
  name: string;
  phone: string;
  budget: string | null;
  source: string | null;
  property: string | null;
  status: LeadStatus;
  assigned_to: number | null;
  assigned_user_name: string | null;
  created_at: Date;
}

interface CountRow extends RowDataPacket {
  total: number;
}

export interface LeadInput {
  name: string;
  phone: string;
  budget?: string;
  source?: string;
  property?: string;
  status?: LeadStatus;
  assigned_to?: number;
}

function whereClause(filters: { status?: string; search?: string; assigned_to?: string }) {
  const where: string[] = [];
  const params: unknown[] = [];

  if (filters.status) {
    where.push("l.status = ?");
    params.push(filters.status);
  }

  if (filters.assigned_to) {
    where.push("l.assigned_to = ?");
    params.push(Number(filters.assigned_to));
  }

  if (filters.search) {
    where.push("(l.name LIKE ? OR l.phone LIKE ? OR l.source LIKE ?)");
    const term = `%${filters.search}%`;
    params.push(term, term, term);
  }

  return { sql: where.length > 0 ? `WHERE ${where.join(" AND ")}` : "", params };
}

export async function listLeads(filters: { status?: string; search?: string; assigned_to?: string }, pagination: PaginationOptions) {
  const pool = getPool();
  const where = whereClause(filters);
  const [rows] = await pool.execute<LeadRow[]>(
    `SELECT l.*, u.name AS assigned_user_name FROM leads l LEFT JOIN users u ON u.id = l.assigned_to ${where.sql} ORDER BY l.created_at DESC LIMIT ? OFFSET ?`,
    [...where.params, pagination.limit, pagination.offset],
  );
  const [count] = await pool.execute<CountRow[]>(`SELECT COUNT(*) AS total FROM leads l ${where.sql}`, where.params);
  return { rows, total: count[0].total };
}

export async function createLead(input: LeadInput) {
  const pool = getPool();
  const [result] = await pool.execute<ResultSetHeader>(
    "INSERT INTO leads (name, phone, budget, source, property, status, assigned_to) VALUES (?, ?, ?, ?, ?, ?, ?)",
    [input.name, input.phone, input.budget ?? null, input.source ?? null, input.property ?? null, input.status ?? "new", input.assigned_to ?? null],
  );
  return getLeadById(result.insertId);
}

export async function getLeadById(id: number) {
  const pool = getPool();
  const [rows] = await pool.execute<LeadRow[]>(
    "SELECT l.*, u.name AS assigned_user_name FROM leads l LEFT JOIN users u ON u.id = l.assigned_to WHERE l.id = ? LIMIT 1",
    [id],
  );

  if (rows.length === 0) {
    throw new ApiError(404, "Lead not found");
  }

  return rows[0];
}

export async function updateLead(id: number, input: Partial<LeadInput>) {
  await getLeadById(id);
  const fields: string[] = [];
  const params: unknown[] = [];

  for (const key of ["name", "phone", "budget", "source", "property", "status", "assigned_to"] as const) {
    if (input[key] !== undefined) {
      fields.push(`${key} = ?`);
      params.push(input[key] ?? null);
    }
  }

  if (fields.length > 0) {
    await getPool().execute(`UPDATE leads SET ${fields.join(", ")} WHERE id = ?`, [...params, id]);
  }

  return getLeadById(id);
}

export async function deleteLead(id: number) {
  await getLeadById(id);
  await getPool().execute("DELETE FROM leads WHERE id = ?", [id]);
  return { id };
}
