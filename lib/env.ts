import "server-only";
import { envSchema, type Env } from "@/lib/validations/env";

let env: Env | undefined;

/**
 * Server settings, checked on first use rather than on import so builds and
 * public pages work without them. Errors name the setting, never its value.
 */
export function getEnv(): Env {
  if (env) return env;

  const result = envSchema.safeParse(process.env);
  if (!result.success) {
    const problems = result.error.issues.map((i) => `${i.path.join(".")} ${i.message}`);
    throw new Error(`Invalid server configuration: ${problems.join("; ")}`);
  }
  return (env = result.data);
}
