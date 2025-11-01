import "dotenv/config";
import { neon } from "@neondatabase/serverless";

const sqlNeon = neon(process.env.DATABASE_URL);
export default sqlNeon;
