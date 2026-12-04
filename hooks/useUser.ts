/*
 * File: useUser.ts
 * Author: Douglas Dickens
 * Date: 2026-12-03
 * Description: This hook tells any component who is logged in and whether
 * they are an admin. It takes no inputs. It listens to Supabase Auth for
 * login and logout events, and after each one it looks up the user's role in
 * the profiles table. It returns the user, their role, an isAdmin flag and a
 * loading flag so components can wait before deciding what to show.
 */

"use client";

import { useEffect, useState } from "react";
import type { User } from "@supabase/supabase-js";
import { supabase } from "../lib/supabase";

export type Role = "admin" | "viewer";

export default function useUser() {
  // ---- State ----
  const [user, setUser] = useState<User | null>(null);
  const [role, setRole] = useState<Role | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // ---- Look up the role for the current user ----
    async function loadRole(currentUser: User | null) {
      setUser(currentUser);
      if (!currentUser) {
        setRole(null);
        setLoading(false);
        return;
      }
      const { data } = await supabase
        .from("profiles")
        .select("role")
        .eq("id", currentUser.id)
        .single();
      setRole((data?.role as Role) ?? "viewer");
      setLoading(false);
    }

    // ---- Listen for login / logout ----
    const { data: listener } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        // setTimeout avoids a Supabase deadlock when querying inside this callback
        setTimeout(() => loadRole(session?.user ?? null), 0);
      }
    );

    // ---- Cleanup when the component unmounts ----
    return () => listener.subscription.unsubscribe();
  }, []);

  // ---- Output ----
  return { user, role, isAdmin: role === "admin", loading };
}