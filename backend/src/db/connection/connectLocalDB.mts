import { Pool } from "pg";

const DB_HOST = process.env.DB_HOST;
const DB_PORT = process.env.DB_PORT;
const DB_USER = process.env.DB_USER;
const DB_PASSWORD = process.env.DB_PASSWORD;
const DB_NAME = process.env.DB_NAME;

const DATABASE_URL = `postgres://${DB_USER}:${DB_PASSWORD}@${DB_HOST}:5432/${DB_NAME}`;

const pool = new Pool({
  connectionString: DATABASE_URL,
});

export const pool2 = new Pool({
  connectionString: process.env.DATABASE_URL_NEW,
});

export default pool;
