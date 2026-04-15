import type { RowDataPacket } from "mysql2";
import { getPool } from "../config/database";
import { ApiError } from "../utils/ApiError";

interface UserRow extends RowDataPacket {
  id: number;
  name: string;
  email: string;
  role: string;
  phone: string | null;
  created_at: Date;
}

export async function listUsers() {
  const pool = getPool();
  const [rows] = await pool.execute<UserRow[]>(
    "SELECT id, name, email, role, phone, created_at FROM users ORDER BY created_at DESC",
  );
  return rows;
}

export async function getUserById(id: number) {
  const pool = getPool();
  const [rows] = await pool.execute<UserRow[]>(
    "SELECT id, name, email, role, phone, created_at FROM users WHERE id = ? LIMIT 1",
    [id],
  );

  if (rows.length === 0) {
    throw new ApiError(404, "User not found");
  }

  return rows[0];
}
