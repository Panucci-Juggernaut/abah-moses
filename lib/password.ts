import "server-only";
import { hash, verify } from "@node-rs/argon2";

// OWASP's recommended minimum for Argon2id, which is this library's default algorithm.
const OPTIONS = { memoryCost: 19456, timeCost: 2, parallelism: 1 };

// Hash of a discarded random password, made with OPTIONS. Fixed rather than
// computed on demand, which would make the first check after a start slower.
const DUMMY_HASH =
  "$argon2id$v=19$m=19456,t=2,p=1$bsFuBdb6g+WORXVtlzvXCw$oudyVD0RKbQR5HpddPCZnzB3nHX50uC2MX3RuAf5BTU";

export function hashPassword(password: string) {
  return hash(password, OPTIONS);
}

/**
 * Checks a password. With no stored hash it still does the same work against a
 * dummy one, so an unknown email can't be spotted by a faster response.
 */
export async function verifyPassword(storedHash: string | undefined, password: string) {
  const matches = await verify(storedHash ?? DUMMY_HASH, password);
  return storedHash !== undefined && matches;
}
