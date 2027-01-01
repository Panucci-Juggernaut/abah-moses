import type { DefaultSession } from "next-auth";
import type { DefaultJWT } from "next-auth/jwt";

declare module "next-auth" {
  interface User {
    sessionVersion?: number;
  }
  interface Session {
    user: { id: string } & DefaultSession["user"];
    sessionVersion: number;
  }
}

declare module "@auth/core/jwt" {
  interface JWT extends DefaultJWT {
    sessionVersion?: number;
    /** When the owner signed in, in milliseconds. */
    signedInAt?: number;
  }
}
