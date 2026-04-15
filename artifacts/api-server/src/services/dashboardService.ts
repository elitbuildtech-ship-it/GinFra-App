import type { RowDataPacket } from "mysql2";
import { getPool } from "../config/database";

interface CountRow extends RowDataPacket {
  total: number;
}

interface AmountRow extends RowDataPacket {
  total: number | string | null;
}

interface ActivityRow extends RowDataPacket {
  id: string;
  type: "lead" | "visit" | "expense" | "attendance" | "deal";
  message: string;
  timestamp: Date | string;
  icon: string;
}

async function count(sql: string, params: unknown[] = []) {
  const [rows] = await getPool().execute<CountRow[]>(sql, params);
  return Number(rows[0]?.total ?? 0);
}

export async function getDashboardStats() {
  const today = new Date().toISOString().split("T")[0];
  const monthStart = `${today.slice(0, 7)}-01`;

  const [totalLeads, activeDeals, siteVisitsToday, presentToday] = await Promise.all([
    count("SELECT COUNT(*) AS total FROM leads"),
    count("SELECT COUNT(*) AS total FROM leads WHERE status IN ('visit', 'negotiation')"),
    count("SELECT COUNT(*) AS total FROM site_visits WHERE DATE(visit_date) = ?", [today]),
    count("SELECT COUNT(*) AS total FROM attendance WHERE date = ? AND status = 'present'", [today]),
  ]);

  const [expenseRows] = await getPool().execute<AmountRow[]>(
    "SELECT COALESCE(SUM(amount), 0) AS total FROM expenses WHERE status = 'approved' AND created_at >= ?",
    [monthStart],
  );

  return {
    totalLeads,
    activeDeals,
    siteVisitsToday,
    monthlyExpenses: Number(expenseRows[0]?.total ?? 0),
    presentToday,
  };
}

export async function getDashboardActivity() {
  const [rows] = await getPool().query<ActivityRow[]>(
    `
      SELECT CONCAT('lead-', l.id) AS id, IF(l.status = 'closed', 'deal', 'lead') AS type,
             IF(l.status = 'closed', CONCAT(l.name, ' deal closed'), CONCAT(l.name, ' added as lead')) AS message,
             l.created_at AS timestamp, IF(l.status = 'closed', 'award', 'user-plus') AS icon
      FROM leads l
      UNION ALL
      SELECT CONCAT('visit-', sv.id), 'visit',
             CONCAT('Site visit scheduled with ', COALESCE(l.name, 'lead')), sv.visit_date, 'map-pin'
      FROM site_visits sv LEFT JOIN leads l ON l.id = sv.lead_id
      UNION ALL
      SELECT CONCAT('expense-', e.id), 'expense',
             CONCAT(COALESCE(e.title, e.category), ' expense - Rs ', FORMAT(e.amount, 0)), e.created_at, 'file-text'
      FROM expenses e
      UNION ALL
      SELECT CONCAT('attendance-', a.id), 'attendance',
             CONCAT(COALESCE(u.name, 'User'), ' marked ', a.status), a.date, 'clock'
      FROM attendance a LEFT JOIN users u ON u.id = a.user_id
      ORDER BY timestamp DESC
      LIMIT 20
    `,
  );
  return rows;
}