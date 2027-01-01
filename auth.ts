import "server-only";
import NextAuth, { CredentialsSignin } from "next-auth";
import Credentials from "next-auth/providers/credentials";
import authConfig from "@/auth.config";
import { verifyOwnerCredentials } from "@/services/auth";

class RateLimitedError extends CredentialsSignin {
  code = "rate_limited";
}

export const { auth, handlers, signIn, signOut } = NextAuth({
  ...authConfig,
  providers: [
    Credentials({
      credentials: { email: {}, password: {} },
      async authorize(credentials, request) {
        const result = await verifyOwnerCredentials(credentials, request.headers);
        if (result.status === "rate_limited") throw new RateLimitedError();
        return result.status === "ok" ? result.owner : null;
      },
    }),
  ],
});
