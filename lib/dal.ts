import "server-only";
import { redirect } from "next/navigation";
import { cache } from "react";
import { auth } from "@/auth";
import { findSessionOwner } from "@/services/auth";

/**
 * The signed-in owner, checked against the database, or null. Runs once per
 * render however often it's called. Don't wrap this in `use cache`: a password
 * reset has to end sessions immediately.
 */
export const getCurrentOwner = cache(async () => {
  const session = await auth();
  if (!session?.user?.id) return null;
  return findSessionOwner(session.user.id, session.sessionVersion);
});

/** Call this in every admin page, data read and server action. The proxy alone isn't enough. */
export async function requireOwner() {
  return (await getCurrentOwner()) ?? redirect("/login");
}
