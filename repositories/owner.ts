import "server-only";
import { getPrisma } from "@/lib/prisma";

export function findOwnerCredentials(email: string) {
  return getPrisma().owner.findUnique({
    where: { email },
    select: { id: true, passwordHash: true, sessionVersion: true },
  });
}

export function findOwnerForSession(id: string) {
  return getPrisma().owner.findUnique({
    where: { id },
    select: { id: true, name: true, email: true, sessionVersion: true },
  });
}

/** Creates the owner, or replaces their details and ends all existing sessions. */
export function saveOwner(data: { email: string; name?: string; passwordHash: string }) {
  return getPrisma().owner.upsert({
    where: { slot: "OWNER" },
    create: data,
    update: { ...data, sessionVersion: { increment: 1 } },
    select: { email: true, sessionVersion: true },
  });
}
