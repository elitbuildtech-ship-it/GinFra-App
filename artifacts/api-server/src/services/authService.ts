import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import type { ResultSetHeader, RowDataPacket } from "mysql2";
import { getPool } from "../config/database";
import { env } from "../config/env";
import type { AuthUser, UserRole } from "../models/types";
import { ApiError } from "../utils/ApiError";

interface UserRow extends RowDataPacket {
  id: number;
  name: string;
  email: string;
  password: string;
  role: UserRole;
  phone: string | null;
  created_at: Date;
}

export interface RegisterInput {
  name: string;
  email: string;
  password: string;
  role?: UserRole;
  phone?: string;
}

export interface LoginInput {
  email: string;
  password: string;
}

function sanitizeUser(user: UserRow): AuthUser & { phone: string | null; created_at: Date } {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
    phone: user.phone,
    created_at: user.created_at,
  };
}

function signToken(user: AuthUser) {
  return jwt.sign(user, env.jwtSecret, { expiresIn: env.jwtExpiresIn as jwt.SignOptions["expiresIn"] });
}

export async function register(input: RegisterInput) {
  const pool = getPool();
  const [existing] = await pool.execute<UserRow[]>("SELECT * FROM users WHERE email = ? LIMIT 1", [input.email]);

  if (existing.length > 0) {
    throw new ApiError(409, "A user with this email already exists");
  }

  const passwordHash = await bcrypt.hash(input.password, 12);
  const [result] = await pool.execute<ResultSetHeader>(
    "INSERT INTO users (name, email, password, role, phone) VALUES (?, ?, ?, ?, ?)",
    [input.name, input.email, passwordHash, input.role ?? "agent", input.phone ?? null],
  );

  const [users] = await pool.execute<UserRow[]>("SELECT * FROM users WHERE id = ? LIMIT 1", [result.insertId]);
  const user = sanitizeUser(users[0]);
  const token = signToken(user);

  return { user, token };
}

export async function login(input: LoginInput) {
  const pool = getPool();
  const [users] = await pool.execute<UserRow[]>("SELECT * FROM users WHERE email = ? LIMIT 1", [input.email]);

  if (users.length === 0) {
    throw new ApiError(401, "Invalid email or password");
  }

  const user = users[0];
  const matches = await bcrypt.compare(input.password, user.password);

  if (!matches) {
    throw new ApiError(401, "Invalid email or password");
  }

  const sanitized = sanitizeUser(user);
  const token = signToken(sanitized);

  return { user: sanitized, token };
}
