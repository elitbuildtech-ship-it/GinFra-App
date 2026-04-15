import mysql, { type Pool, type PoolConnection, type RowDataPacket } from "mysql2/promise";
import { env, hasMysqlConfig } from "./env";
import { ApiError } from "../utils/ApiError";

let pool: Pool | null = null;

export function getPool(): Pool {
  if (!hasMysqlConfig()) {
    throw new ApiError(503, "MySQL database is not configured. Set MYSQL_HOST, MYSQL_USER, MYSQL_PASSWORD, and MYSQL_DATABASE.");
  }

  if (!pool) {
    pool = mysql.createPool({
      host: env.mysql.host,
      port: env.mysql.port,
      user: env.mysql.user,
      password: env.mysql.password,
      database: env.mysql.database,
      waitForConnections: true,
      connectionLimit: env.mysql.connectionLimit,
      namedPlaceholders: true,
      timezone: "Z",
    });
  }

  return pool;
}

export async function query<T extends RowDataPacket[]>(sql: string, params: unknown[] | Record<string, unknown> = []) {
  const [rows] = await getPool().execute<T>(sql, params);
  return rows;
}

export async function transaction<T>(callback: (connection: PoolConnection) => Promise<T>) {
  const connection = await getPool().getConnection();
  try {
    await connection.beginTransaction();
    const result = await callback(connection);
    await connection.commit();
    return result;
  } catch (error) {
    await connection.rollback();
    throw error;
  } finally {
    connection.release();
  }
}
