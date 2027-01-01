import { z } from "zod";

const postgresUrl = z.url({ protocol: /^postgres(ql)?$/, error: "must be a Postgres connection string" });
const secret = z.string("is missing").min(32, "must be at least 32 characters");

export const envSchema = z.object({
  AUTH_SECRET: secret,
  RATE_LIMIT_SECRET: secret,
  DATABASE_URL: postgresUrl,
});

export type Env = z.infer<typeof envSchema>;
