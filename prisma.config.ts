import { config } from "dotenv";
import { defineConfig } from "prisma/config";

config({ quiet: true });

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: { path: "prisma/migrations" },
  datasource: {
    // Not Prisma's env() helper: it throws when unset, which would break
    // `prisma generate` on installs that have no database configured.
    url: process.env.DIRECT_URL ?? "",
  },
});
