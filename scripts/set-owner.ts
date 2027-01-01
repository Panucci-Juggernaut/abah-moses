/**
 * Creates the owner account, or replaces its details and password.
 * Run with `npm run owner:set`. Uses DATABASE_URL.
 */
import { createInterface } from "node:readline/promises";
import { Writable } from "node:stream";
import { config } from "dotenv";
import { getEnv } from "@/lib/env";
import { hashPassword } from "@/lib/password";
import { getPrisma } from "@/lib/prisma";
import { newOwnerSchema } from "@/lib/validations/auth";
import { saveOwner } from "@/repositories/owner";

config({ quiet: true });

// Passwords are only ever prompted for: arguments would stay in shell history.
if (!process.stdin.isTTY) fail("Run this in an interactive terminal.");

let hidden = false;
const output = new Writable({
  write(chunk, _encoding, done) {
    if (!hidden) process.stdout.write(chunk);
    done();
  },
});
const prompt = createInterface({ input: process.stdin, output, terminal: true });
prompt.on("SIGINT", () => {
  process.stdout.write("\n");
  fail("Cancelled.");
});

async function askHidden(question: string) {
  process.stdout.write(question);
  hidden = true;
  try {
    return await prompt.question("");
  } finally {
    hidden = false;
    process.stdout.write("\n");
  }
}

function fail(message: string): never {
  console.error(message);
  process.exit(1);
}

async function main() {
  const { host, pathname } = new URL(getEnv().DATABASE_URL);
  console.log(`Database: ${host}${pathname}`);
  console.log("If an owner already exists, they are replaced and signed out everywhere.\n");

  const email = await prompt.question("Email: ");
  const name = await prompt.question("Name (optional): ");
  const password = await askHidden("Password (at least 12 characters): ");
  const repeated = await askHidden("Repeat password: ");

  if (password !== repeated) fail("The passwords don't match.");
  const parsed = newOwnerSchema.safeParse({ email, name, password });
  if (!parsed.success) fail(parsed.error.issues.map((issue) => issue.message).join("\n"));

  const answer = await prompt.question(`Save ${parsed.data.email} as the owner on ${host}? (y/N) `);
  if (answer.trim().toLowerCase() !== "y") fail("Nothing was changed.");

  const { password: newPassword, ...details } = parsed.data;
  const owner = await saveOwner({ ...details, passwordHash: await hashPassword(newPassword) });
  console.log(`Saved ${owner.email}.`);

  prompt.close();
  await getPrisma().$disconnect();
}

main().catch((error: unknown) => fail(error instanceof Error ? error.message : "Something went wrong."));
