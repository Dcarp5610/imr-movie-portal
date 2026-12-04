/*
 * File: components/AuthButton.tsx
 * Author: Douglas Dickens
 * Date: 2026-12-03
 * Description: This component shows the login state in the navbar. It takes
 * no props and reads the current user and role from the useUser hook. While
 * the user is loading it shows an empty spacer; when logged out it shows a
 * Log in link. When logged in it shows the user's email and role with a Log
 * out button that signs them out and sends them back to the login page.
 */

"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import useUser from "../hooks/useUser";
import { supabase } from "../lib/supabase";

export default function AuthButton() {
  const { user, role, loading } = useUser();
  const router = useRouter();

  // ---- Logout handler ----
  async function handleLogout() {
    await supabase.auth.signOut();
    router.replace("/login");
    router.refresh();
  }

  // ---- Render ----
  if (loading) return <div className="w-20" />;

  if (!user) {
    return (
      <Link href="/login" className="rounded bg-blue-600 px-3 py-1 text-sm">
        Log in
      </Link>
    );
  }

  return (
    <div className="flex items-center gap-3 text-sm">
      <span className="hidden sm:inline">
        {user.email} ({role})
      </span>
      <button
        onClick={handleLogout}
        className="rounded bg-slate-700 px-3 py-1 hover:bg-slate-600"
      >
        Log out
      </button>
    </div>
  );
}