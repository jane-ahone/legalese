import { Pool } from "pg";

// const pool = new Pool({
//   host: "localhost", // Or your PostgreSQL host
//   database: "Legalese",
//   user: "postgres",
//   password: "zaine",
//   port: 5432, // Default PostgreSQL port
// });

const pool = new Pool({
  host: "legalese-db.crcwuummiqnn.eu-north-1.rds.amazonaws.com",
  database: "legalese-db",
  user: "postgres",
  password: "zaine",
  port: 5432, // Default PostgreSQL port
});

export default pool;
