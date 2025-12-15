import dotenv from "dotenv";
import {drizzle} from 'drizzle-orm/node-postgres'
import { Pool } from "pg";

dotenv.config();

const DB_HOST = process.env.DB_HOST;
const DB_PORT = process.env.DB_PORT;
const DB_USER = process.env.DB_USER;
const DB_PASSWORD = process.env.DB_PASSWORD;
const DB_NAME = process.env.DB_NAME;

const DATABASE_URL = `postgres://${DB_USER}:${DB_PASSWORD}@${DB_HOST}:5432/${DB_NAME}`;

const pool = new Pool({
  connectionString: DATABASE_URL,
});

export default pool;
