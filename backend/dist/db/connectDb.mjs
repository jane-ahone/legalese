import { Pool } from "pg";
const pool = new Pool({
    host: "localhost", // Or your PostgreSQL host
    database: "Legalese",
    user: "postgres",
    password: "zaine",
    port: 5432, // Default PostgreSQL port
});
export default pool;
