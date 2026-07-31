import "dotenv/config";

type EnvVariables =
  | "DATABASE_URL_LOCAL"
  | "DATABASE_URL_PROD"
  | "DATABASE_URL_NEW"
  | "DATABASE_URL"

function getEnvOrThrow(envName: EnvVariables) {
  const env = process.env[envName];
  if (!env) {
    throw new Error(`Environmental variable ${envName} not set`);
  }
  return env;
}

export default getEnvOrThrow;
