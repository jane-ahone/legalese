import { Pool } from "pg";
import "dotenv/config";
// const pool = new Pool({
//   host: "localhost", // Or your PostgreSQL host
//   database: "Legalese",
//   user: "postgres",
//   password: "zaine",
//   port: 5432, // Default PostgreSQL port
// });
const pool = new Pool({
    host: process.env.DB_HOST,
    database: process.env.DB_NAME,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    port: process.env.DB_PORT,
});
export default pool;
