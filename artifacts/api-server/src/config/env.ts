import dotenv from "dotenv";

dotenv.config();

export const env = {
  nodeEnv: process.env.NODE_ENV ?? "development",
  port: process.env.PORT,
  jwtSecret: process.env.JWT_SECRET ?? process.env.SESSION_SECRET ?? "ginfra-development-secret",
  jwtExpiresIn: process.env.JWT_EXPIRES_IN ?? "7d",
  mysql: {
    host: process.env.MYSQL_HOST,
    port: Number(process.env.MYSQL_PORT ?? 3306),
    user: process.env.MYSQL_USER,
    password: process.env.MYSQL_PASSWORD,
    database: process.env.MYSQL_DATABASE ?? "ginfra_crm",
    connectionLimit: Number(process.env.MYSQL_CONNECTION_LIMIT ?? 10),
  },
};

export function hasMysqlConfig() {
  return Boolean(env.mysql.host && env.mysql.user && env.mysql.password && env.mysql.database);
}
