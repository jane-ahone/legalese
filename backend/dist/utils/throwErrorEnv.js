import "dotenv/config";
function getEnvOrThrow(envName) {
    const env = process.env[envName];
    if (!env) {
        throw new Error(`Environmental variable ${envName} not set`);
    }
    return env;
}
export default getEnvOrThrow;
