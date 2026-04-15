import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import bcrypt from "bcryptjs";
import dotenv from "dotenv";
import mysql from "mysql2/promise";

dotenv.config();

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const database = process.env.MYSQL_DATABASE ?? "ginfra_crm";
const host = process.env.MYSQL_HOST;
const user = process.env.MYSQL_USER;
const password = process.env.MYSQL_PASSWORD;
const port = Number(process.env.MYSQL_PORT ?? 3306);

if (!host || !user || !password) {
  throw new Error("Set MYSQL_HOST, MYSQL_USER, and MYSQL_PASSWORD before running the seed script.");
}

const bootstrap = await mysql.createConnection({ host, user, password, port, multipleStatements: true });
const schema = await fs.readFile(path.join(root, "sql", "schema.sql"), "utf8");
await bootstrap.query(schema);
await bootstrap.end();

const db = await mysql.createConnection({ host, user, password, port, database });
const passwordHash = await bcrypt.hash("Password@123", 12);

await db.execute(
  "INSERT INTO users (id, name, email, password, role, phone) VALUES (1, 'Admin User', 'admin@ginfra.com', ?, 'admin', '+91 90000 00001') ON DUPLICATE KEY UPDATE name = VALUES(name), role = VALUES(role), phone = VALUES(phone)",
  [passwordHash],
);
await db.execute(
  "INSERT INTO users (id, name, email, password, role, phone) VALUES (2, 'Amit Singh', 'amit@ginfra.com', ?, 'manager', '+91 90000 00002') ON DUPLICATE KEY UPDATE name = VALUES(name), role = VALUES(role), phone = VALUES(phone)",
  [passwordHash],
);
await db.execute(
  "INSERT INTO users (id, name, email, password, role, phone) VALUES (3, 'Sneha Patel', 'sneha@ginfra.com', ?, 'agent', '+91 90000 00003') ON DUPLICATE KEY UPDATE name = VALUES(name), role = VALUES(role), phone = VALUES(phone)",
  [passwordHash],
);

const leads = [
  [1, "Rajesh Kumar", "+91 98765 43210", "45L", "Website", "new", 3],
  [2, "Priya Sharma", "+91 87654 32109", "72L", "Referral", "contacted", 3],
  [3, "Arun Mehta", "+91 76543 21098", "1.2Cr", "Walk-in", "visit", 2],
  [4, "Sunita Patel", "+91 65432 10987", "58L", "MagicBricks", "negotiation", 2],
  [5, "Vikram Singh", "+91 54321 09876", "95L", "99Acres", "closed", 3],
];
for (const lead of leads) {
  await db.execute(
    "INSERT INTO leads (id, name, phone, budget, source, status, assigned_to) VALUES (?, ?, ?, ?, ?, ?, ?) ON DUPLICATE KEY UPDATE name = VALUES(name), phone = VALUES(phone), budget = VALUES(budget), source = VALUES(source), status = VALUES(status), assigned_to = VALUES(assigned_to)",
    lead,
  );
}

await db.execute("INSERT IGNORE INTO site_visits (id, lead_id, user_id, visit_date, location, notes) VALUES (1, 3, 2, '2026-04-15 10:00:00', 'Royal Enclave', 'Interested in 3BHK'), (2, 2, 3, '2026-04-15 14:00:00', 'Skyline Towers', 'Budget flexible')");
await db.execute("INSERT IGNORE INTO expenses (id, user_id, amount, category, description, status) VALUES (1, 2, 2500.00, 'Travel', 'Site visit transport', 'pending'), (2, 3, 3200.00, 'Meals', 'Client lunch meeting', 'approved'), (3, 2, 8500.00, 'Marketing', 'Flyers printing', 'approved')");
await db.execute("INSERT IGNORE INTO attendance (id, user_id, date, check_in, check_out, status) VALUES (1, 1, '2026-04-15', '09:00:00', '18:00:00', 'present'), (2, 2, '2026-04-15', '09:15:00', '18:30:00', 'present'), (3, 3, '2026-04-15', '10:00:00', '15:00:00', 'half_day')");
await db.execute("INSERT IGNORE INTO inventory (id, property_name, location, price, status, added_by) VALUES (1, 'Green Valley Phase 2', 'Noida Extension', 4500000.00, 'available', 1), (2, 'Skyline Towers', 'Gurugram Sector 67', 7200000.00, 'available', 1), (3, 'Metro View Residency', 'Dwarka Expressway', 9500000.00, 'sold', 2)");
await db.execute("INSERT IGNORE INTO clients (id, name, phone, email, linked_lead_id) VALUES (1, 'Vikram Singh', '+91 54321 09876', 'vikram@email.com', 5), (2, 'Meera Iyer', '+91 98712 34567', 'meera@email.com', NULL)");

await db.end();
console.log("GINFRA CRM database schema and seed data completed.");
