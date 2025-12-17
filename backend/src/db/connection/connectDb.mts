import { neon } from "@neondatabase/serverless";

const DATABASE_URL = process.env.DATABASE_URL_PROD;

if (!DATABASE_URL) {
  throw new Error("No Url String");
}

const sqlNeon = neon(DATABASE_URL);

export default sqlNeon;
