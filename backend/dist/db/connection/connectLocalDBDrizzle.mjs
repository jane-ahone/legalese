import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
const DATABASE_URL = process.env.DATABASE_URL_NEW;
if (!DATABASE_URL) {
    throw new Error("Database variable is not set");
}
const pool = new Pool({
    connectionString: DATABASE_URL,
});
export const db = drizzle({ client: pool, casing: "snake_case" });
