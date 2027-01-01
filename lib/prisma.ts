import "server-only";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@/generated/prisma/client";
import { getEnv } from "@/lib/env";

// Kept on globalThis so dev reloads reuse one client instead of opening more.
const globalForPrisma = globalThis as typeof globalThis & { prisma?: PrismaClient };

/** The shared database client, created on first use. Only `repositories/` should call this. */
export function getPrisma() {
  return (globalForPrisma.prisma ??= new PrismaClient({
    adapter: new PrismaPg({ connectionString: getEnv().DATABASE_URL, connectionTimeoutMillis: 10_000 }),
  }));
}
