import type { ResultSetHeader, RowDataPacket } from "mysql2";
import { getPool } from "../config/database";
import type { VisitStatus } from "../models/types";

interface SiteVisitRow extends RowDataPacket {
  id: number;
  lead_id: number;
  user_id: number;
  visit_date: Date;
  location: string;
  notes: string | null;
  status: VisitStatus;
  lead_name: string | null;
  user_name: string | null;
}

export interface SiteVisitInput {
  lead_id: number;
  user_id: number;
  visit_date: string;
  location: string;
  notes?: string;
  status?: VisitStatus;
}

export async function listSiteVisits() {
  const [rows] = await getPool().execute<SiteVisitRow[]>(
    "SELECT sv.*, l.name AS lead_name, u.name AS user_name FROM site_visits sv LEFT JOIN leads l ON l.id = sv.lead_id LEFT JOIN users u ON u.id = sv.user_id ORDER BY sv.visit_date DESC",
  );
  return rows;
}

export async function createSiteVisit(input: SiteVisitInput) {
  const [result] = await getPool().execute<ResultSetHeader>(
    "INSERT INTO site_visits (lead_id, user_id, visit_date, location, notes, status) VALUES (?, ?, ?, ?, ?, ?)",
    [input.lead_id, input.user_id, input.visit_date, input.location, input.notes ?? null, input.status ?? "scheduled"],
  );
  const [rows] = await getPool().execute<SiteVisitRow[]>(
    "SELECT sv.*, l.name AS lead_name, u.name AS user_name FROM site_visits sv LEFT JOIN leads l ON l.id = sv.lead_id LEFT JOIN users u ON u.id = sv.user_id WHERE sv.id = ? LIMIT 1",
    [result.insertId],
  );
  return rows[0];
}
