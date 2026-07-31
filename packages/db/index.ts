import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import getEnvOrThrow from "../utils";


const DATABASE_URL = getEnvOrThrow("DATABASE_URL");



export const db = drizzle(DATABASE_URL);