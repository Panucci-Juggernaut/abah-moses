import "server-only";
import { createHmac } from "node:crypto";
import { getEnv } from "@/lib/env";
import { verifyPassword } from "@/lib/password";
import { signInSchema } from "@/lib/validations/auth";
import {
  countAttemptsSince,
  createAttempt,
  deleteAttempt,
  deleteAttemptsBefore,
  deleteAttemptsFor,
} from "@/repositories/login-attempt";
import { findOwnerCredentials, findOwnerForSession } from "@/repositories/owner";

const MAX_ATTEMPTS = 5;
const WINDOW_MS = 15 * 60 * 1000;
const RETENTION_MS = 24 * 60 * 60 * 1000;

type SignInResult =
  | { status: "ok"; owner: { id: string; sessionVersion: number } }
  | { status: "invalid" }
  | { status: "rate_limited" };

/** Checks sign-in details. Every route into sign-in goes through here, including NextAuth's own. */
export async function verifyOwnerCredentials(input: unknown, headers: Headers): Promise<SignInResult> {
  const parsed = signInSchema.safeParse(input);
  if (!parsed.success) return { status: "invalid" };
  const { email, password } = parsed.data;

  const address = hashAddress(clientAddress(headers));
  const now = Date.now();

  // Record first, then count: parallel requests all see each other, so they
  // can't slip past the limit together.
  const attempt = await createAttempt(address);
  const attempts = await countAttemptsSince(address, new Date(now - WINDOW_MS));
  if (attempts > MAX_ATTEMPTS) {
    // Refused attempts don't count, so retrying doesn't extend the block.
    await deleteAttempt(attempt.id);
    return { status: "rate_limited" };
  }
  await deleteAttemptsBefore(new Date(now - RETENTION_MS));

  const owner = await findOwnerCredentials(email);
  const matches = await verifyPassword(owner?.passwordHash, password);
  if (!owner || !matches) return { status: "invalid" };

  await deleteAttemptsFor(address);
  return { status: "ok", owner: { id: owner.id, sessionVersion: owner.sessionVersion } };
}

/** The owner behind a session, or null if they're gone or the password was reset since. */
export async function findSessionOwner(id: string, sessionVersion: number) {
  const owner = await findOwnerForSession(id);
  if (!owner || owner.sessionVersion !== sessionVersion) return null;
  return { id: owner.id, name: owner.name, email: owner.email };
}

function clientAddress(headers: Headers) {
  // Only Vercel's own header is trusted; anywhere else a visitor could forge it.
  if (!process.env.VERCEL) return "local";
  return headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
}

function hashAddress(address: string) {
  return createHmac("sha256", getEnv().RATE_LIMIT_SECRET).update(address).digest("hex");
}
