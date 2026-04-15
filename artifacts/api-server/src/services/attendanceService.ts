import type { ResultSetHeader, RowDataPacket } from "mysql2";
import { getPool } from "../config/database";
import { ApiError } from "../utils/ApiError";

interface AttendanceRow extends RowDataPacket {
  id: number;
  user_id: number;
  date: string;
  check_in: string | null;
  check_out: string | null;
  status: string;
  user_name: string | null;
}

export async function listAttendance(date?: string, userId?: string) {
  const where: string[] = [];
  const params: unknown[] = [];

  if (date) {
    where.push("a.date = ?");
    params.push(date);
  }

  if (userId) {
    where.push("a.user_id = ?");
    params.push(Number(userId));
  }

  const whereSql = where.length > 0 ? `WHERE ${where.join(" AND ")}` : "";
  const [rows] = await getPool().execute<AttendanceRow[]>(
    `SELECT a.*, u.name AS user_name FROM attendance a LEFT JOIN users u ON u.id = a.user_id ${whereSql} ORDER BY a.date DESC, a.check_in DESC`,
    params,
  );
  return rows;
}

export async function checkIn(userId: number) {
  const today = new Date().toISOString().split("T")[0];
  const now = new Date().toTimeString().slice(0, 8);
  const [existing] = await getPool().execute<AttendanceRow[]>(
    "SELECT * FROM attendance WHERE user_id = ? AND date = ? LIMIT 1",
    [userId, today],
  );

  if (existing.length > 0) {
    throw new ApiError(409, "Attendance already checked in for today");
  }

  const [result] = await getPool().execute<ResultSetHeader>(
    "INSERT INTO attendance (user_id, date, check_in, status) VALUES (?, ?, ?, 'present')",
    [userId, today, now],
  );
  return getAttendanceById(result.insertId);
}

export async function checkOut(userId: number) {
  const today = new Date().toISOString().split("T")[0];
  const now = new Date().toTimeString().slice(0, 8);
  const [existing] = await getPool().execute<AttendanceRow[]>(
    "SELECT * FROM attendance WHERE user_id = ? AND date = ? LIMIT 1",
    [userId, today],
  );

  if (existing.length === 0) {
    throw new ApiError(404, "Check-in record not found for today");
  }

  await getPool().execute("UPDATE attendance SET check_out = ? WHERE id = ?", [now, existing[0].id]);
  return getAttendanceById(existing[0].id);
}

async function getAttendanceById(id: number) {
  const [rows] = await getPool().execute<AttendanceRow[]>(
    "SELECT a.*, u.name AS user_name FROM attendance a LEFT JOIN users u ON u.id = a.user_id WHERE a.id = ? LIMIT 1",
    [id],
  );
  return rows[0];
}
