import "server-only";
import { getPrisma } from "@/lib/prisma";

export function createAttempt(addressHash: string) {
  return getPrisma().loginAttempt.create({ data: { addressHash }, select: { id: true } });
}

export function countAttemptsSince(addressHash: string, since: Date) {
  return getPrisma().loginAttempt.count({ where: { addressHash, createdAt: { gte: since } } });
}

export function deleteAttempt(id: string) {
  return getPrisma().loginAttempt.deleteMany({ where: { id } });
}

export function deleteAttemptsFor(addressHash: string) {
  return getPrisma().loginAttempt.deleteMany({ where: { addressHash } });
}

export function deleteAttemptsBefore(date: Date) {
  return getPrisma().loginAttempt.deleteMany({ where: { createdAt: { lt: date } } });
}
