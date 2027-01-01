"use server";

import { AuthError, CredentialsSignin } from "next-auth";
import { z } from "zod";
import { signIn, signOut } from "@/auth";
import { signInSchema } from "@/lib/validations/auth";

export type SignInState = {
  /** Sent back so the field keeps its value. The password never is. */
  email?: string;
  message?: string;
  fieldErrors?: { email?: string[]; password?: string[] };
};

export async function signInAction(_previous: SignInState, formData: FormData): Promise<SignInState> {
  const input = { email: formData.get("email"), password: formData.get("password") };
  const email = typeof input.email === "string" ? input.email : "";

  const parsed = signInSchema.safeParse(input);
  if (!parsed.success) return { email, fieldErrors: z.flattenError(parsed.error).fieldErrors };

  try {
    await signIn("credentials", { ...parsed.data, redirectTo: "/admin" });
  } catch (error) {
    // A successful sign-in redirects by throwing, so pass anything else on.
    if (!(error instanceof AuthError)) throw error;
    return { email, message: errorMessage(error) };
  }
  return {};
}

export async function signOutAction() {
  await signOut({ redirectTo: "/login" });
}

function errorMessage(error: AuthError) {
  if (!(error instanceof CredentialsSignin)) return "Something went wrong. Please try again.";
  return error.code === "rate_limited"
    ? "Too many attempts. Try again later."
    : "Incorrect email or password.";
}
