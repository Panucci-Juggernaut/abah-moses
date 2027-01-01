import type { NextAuthConfig } from "next-auth";

const IDLE_LIMIT_SECONDS = 24 * 60 * 60;
const ABSOLUTE_LIMIT_MS = 7 * 24 * 60 * 60 * 1000;

/** Settings shared with `proxy.ts`. Keep database and hashing code out of this file. */
export default {
  pages: { signIn: "/login" },
  // Renewed by the proxy on each admin request, so this is an idle limit.
  session: { strategy: "jwt", maxAge: IDLE_LIMIT_SECONDS },
  providers: [],
  callbacks: {
    jwt({ token, user }) {
      if (user) {
        return { sub: user.id, sessionVersion: user.sessionVersion, signedInAt: Date.now() };
      }
      // Returning null makes NextAuth clear the session.
      if (!token.signedInAt || Date.now() - token.signedInAt > ABSOLUTE_LIMIT_MS) return null;
      return token;
    },
    session({ session, token }) {
      return {
        expires: session.expires,
        user: { id: token.sub ?? "" },
        sessionVersion: token.sessionVersion ?? 0,
      };
    },
  },
} satisfies NextAuthConfig;
