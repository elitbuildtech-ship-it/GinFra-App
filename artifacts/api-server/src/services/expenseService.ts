import type { ResultSetHeader, RowDataPacket } from "mysql2";
import { getPool } from "../config/database";
import type { ExpenseStatus } from "../models/types";
import { ApiError } from "../utils/ApiError";

interface ExpenseRow extends RowDataPacket {
  id: number;
  user_id: number;
  title: string | null;
  amount: number;
  category: string;
  description: string | null;
  status: ExpenseStatus;
  created_at: Date;
  user_name: string | null;
}

export interface ExpenseInput {
  user_id: number;
  title?: string;
  amount: number;
  category: string;
  description?: string;
}

export async function listExpenses(status?: string) {
  const params: unknown[] = [];
  const where = status ? "WHERE e.status = ?" : "";
  if (status) params.push(status);
  const [rows] = await getPool().execute<ExpenseRow[]>(
    `SELECT e.*, u.name AS user_name FROM expenses e LEFT JOIN users u ON u.id = e.user_id ${where} ORDER BY e.created_at DESC`,
    params,
  );
  return rows;
}

export async function createExpense(input: ExpenseInput) {
  const [result] = await getPool().execute<ResultSetHeader>(
    "INSERT INTO expenses (user_id, title, amount, category, description, status) VALUES (?, ?, ?, ?, ?, 'pending')",
    [input.user_id, input.title ?? input.description ?? "Expense", input.amount, input.category, input.description ?? null],
  );
  return getExpenseById(result.insertId);
}

export async function getExpenseById(id: number) {
  const [rows] = await getPool().execute<ExpenseRow[]>(
    "SELECT e.*, u.name AS user_name FROM expenses e LEFT JOIN users u ON u.id = e.user_id WHERE e.id = ? LIMIT 1",
    [id],
  );

  if (rows.length === 0) {
    throw new ApiError(404, "Expense not found");
  }

  return rows[0];
}

export async function updateExpenseStatus(id: number, status: ExpenseStatus) {
  await getExpenseById(id);
  await getPool().execute("UPDATE expenses SET status = ? WHERE id = ?", [status, id]);
  return getExpenseById(id);
}
