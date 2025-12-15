import dotenv from "dotenv";
import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";

const DATABASE_URL = process.env.DATABASE_URL;

if (!DATABASE_URL) {
  throw new Error("Database variable is not set");
}

const db = drizzle({ connection: DATABASE_URL, casing: "snake_case" });
