/*
 * File: app/login/page.tsx
 * Author: Douglas Dickens
 * Date: 2026-12-03
 * Description: This page lets a user log in or create a new account. Its
 * inputs are the email, password and (when signing up) confirm-password
 * fields, plus a toggle between the two modes. On submit it validates the
 * fields with the Zod schemas from lib/authSchemas.ts, then calls Supabase
 * Auth to sign in or sign up. On success it sends the user to the movie list
 * (or asks them to check their email); on failure it shows an error message.
 */

"use client";

import { useState, type SubmitEvent } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "../../lib/supabase";
import { loginSchema, signupSchema } from "../../lib/authSchemas";

type Mode = "login" | "signup";

export default function LoginPage() {
  // ---- Form state ----
  const router = useRouter();
  const [mode, setMode] = useState<Mode>("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const isSignup = mode === "signup";

  // ---- Switch between log in and create account ----
  function switchMode() {
    setMode(isSignup ? "login" : "signup");
    setError(null);
    setMessage(null);
    setConfirmPassword("");
  }

  // ---- Validation ----
  function validate(): string | null {
    const values = { email: email.trim(), password, confirmPassword };
    const result = isSignup
      ? signupSchema.safeParse(values)
      : loginSchema.safeParse(values);
    // show the first problem Zod found, or null if everything passed
    return result.success ? null : result.error.issues[0].message;
  }

  // ---- Submit handler ----
  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setMessage(null);

    const validationError = validate();
    if (validationError) {
      setError(validationError);
      return;
    }

    setSubmitting(true);

    if (isSignup) {
      // create the account
      const { data, error: signUpError } = await supabase.auth.signUp({
        email: email.trim(),
        password,
      });
      setSubmitting(false);
      if (signUpError) {
        setError("Couldn't create the account. It may already exist.");
        return;
      }
      // no session means Supabase wants the email confirmed first
      if (!data.session) {
        setMessage("Account created. Check your email to confirm it, then log in.");
        setMode("login");
        return;
      }
    } else {
      const { error: signInError } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });
      setSubmitting(false);
      if (signInError) {
        setError("Wrong email or password.");
        return;
      }
    }

    router.replace("/");
    router.refresh();
  }

  // ---- Render ----
  return (
    <section className="mx-auto max-w-sm">
      <h1 className="mb-6 text-3xl font-bold text-slate-900">
        {isSignup ? "Create account" : "Log in"}
      </h1>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
        <label className="flex flex-col gap-1 text-sm">
          Email
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="rounded border border-slate-300 px-3 py-2"
            autoComplete="email"
          />
        </label>

        <label className="flex flex-col gap-1 text-sm">
          Password
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="rounded border border-slate-300 px-3 py-2"
            autoComplete={isSignup ? "new-password" : "current-password"}
          />
        </label>

        {isSignup && (
          <label className="flex flex-col gap-1 text-sm">
            Confirm password
            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="rounded border border-slate-300 px-3 py-2"
              autoComplete="new-password"
            />
          </label>
        )}

        {error && <p className="text-sm text-red-600">{error}</p>}
        {message && <p className="text-sm text-green-700">{message}</p>}

        <button
          type="submit"
          disabled={submitting}
          className="rounded bg-blue-600 px-4 py-2 text-white disabled:opacity-50"
        >
          {submitting
            ? "Please wait..."
            : isSignup
              ? "Create account"
              : "Log in"}
        </button>
      </form>

      {/* ---- Mode toggle ---- */}
      <p className="mt-4 text-sm text-slate-600">
        {isSignup ? "Already have an account?" : "New here?"}{" "}
        <button type="button" onClick={switchMode} className="text-blue-600 underline">
          {isSignup ? "Log in" : "Create an account"}
        </button>
      </p>
    </section>
  );
}