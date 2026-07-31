import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import getEnvOrThrow from "../../utils/throwErrorEnv.js";

const DATABASE_URL = getEnvOrThrow("DATABASE_URL_NEW");

const pool = new Pool({
  connectionString: DATABASE_URL,
});

export const db = drizzle({ client: pool, casing: "snake_case" });
