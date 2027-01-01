"use client";

import { useActionState, useEffect, useRef } from "react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { signInAction } from "@/lib/actions/auth";
import styles from "./login-form.module.css";

export default function LoginForm() {
  const [state, formAction, pending] = useActionState(signInAction, {});
  const formRef = useRef<HTMLFormElement>(null);
  const emailError = state.fieldErrors?.email?.[0];
  const passwordError = state.fieldErrors?.password?.[0];

  // After a failed attempt, move to the first invalid field or the message.
  useEffect(() => {
    formRef.current?.querySelector<HTMLElement>("[aria-invalid=true], [role=alert]")?.focus();
  }, [state]);

  return (
    <Card className={styles.card}>
      <CardHeader>
        <CardTitle>
          <h1 className={styles.title}>Sign in</h1>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form ref={formRef} action={formAction} noValidate>
          <FieldGroup>
            {state.message && (
              <Alert variant="destructive" tabIndex={-1}>
                <AlertDescription>{state.message}</AlertDescription>
              </Alert>
            )}
            <Field data-invalid={!!emailError}>
              <FieldLabel htmlFor="email">Email</FieldLabel>
              <Input
                key={state.email}
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                defaultValue={state.email}
                required
                aria-invalid={!!emailError}
                aria-describedby={emailError && "email-error"}
                className={styles.input}
              />
              <FieldError id="email-error">{emailError}</FieldError>
            </Field>
            <Field data-invalid={!!passwordError}>
              <FieldLabel htmlFor="password">Password</FieldLabel>
              <Input
                id="password"
                name="password"
                type="password"
                autoComplete="current-password"
                required
                aria-invalid={!!passwordError}
                aria-describedby={passwordError && "password-error"}
                className={styles.input}
              />
              <FieldError id="password-error">{passwordError}</FieldError>
            </Field>
            <Button type="submit" disabled={pending} className={styles.submit}>
              {pending ? "Signing in…" : "Sign in"}
            </Button>
          </FieldGroup>
        </form>
      </CardContent>
    </Card>
  );
}
