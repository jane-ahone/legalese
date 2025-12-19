import "dotenv/config";
import { defineConfig } from "drizzle-kit";
import { getEnvOrThrow } from "./utils/throwErrorEnv";

export default defineConfig({
  out: "./drizzle",
  schema: "./src/db/schema.ts",
  dialect: "postgresql",
  dbCredentials: {
    url: getEnvOrThrow("DATABASE_URL_NEW"),
  },
});
