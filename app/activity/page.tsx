/*
 * File: app/activity/page.tsx
 * Author: Douglas Dickens
 * Date: 2026-12-03
 * Description: This admin-only page shows the history of changes to movies.
 * It takes no props; it reads the user's role from useUser and loads the
 * newest 100 rows from the activity_log table in Supabase. For edits it
 * compares the old and new values to list which fields changed. Its output
 * is a table of when, who, what action and which movie, or an "admins only"
 * message for viewers.
 */

"use client";

import { useEffect, useState } from "react";
import useUser from "../../hooks/useUser";
import { supabase } from "../../lib/supabase";

// ---- Types ----
type ActivityEntry = {
  id: number;
  action: "INSERT" | "UPDATE" | "DELETE";
  movie_title: string | null;
  user_email: string | null;
  old_data: Record<string, unknown> | null;
  new_data: Record<string, unknown> | null;
  created_at: string;
};

const actionLabels = { INSERT: "Added", UPDATE: "Edited", DELETE: "Deleted" };

// ---- Helper: which fields changed in an edit ----
function describeChange(entry: ActivityEntry): string {
  if (entry.action !== "UPDATE") return "";
  const changed = Object.keys(entry.new_data ?? {}).filter(
    (key) =>
      key !== "created_at" &&
      JSON.stringify(entry.old_data?.[key]) !==
        JSON.stringify(entry.new_data?.[key])
  );
  return changed.length ? changed.join(", ") : "no changes";
}

export default function ActivityPage() {
  // ---- State ----
  const { isAdmin, loading: userLoading } = useUser();
  const [entries, setEntries] = useState<ActivityEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // ---- Load the log once we know the user is an admin ----
  useEffect(() => {
    if (!isAdmin) return;
    async function loadLog() {
      const { data, error: loadError } = await supabase
        .from("activity_log")
        .select("*")
        .order("created_at", { ascending: false })
        .limit(100);
      if (loadError) setError("Couldn't load the activity log.");
      else setEntries(data as ActivityEntry[]);
      setLoading(false);
    }
    loadLog();
  }, [isAdmin]);

  // ---- Render: guards ----
  if (userLoading) return <p>Loading...</p>;
  if (!isAdmin) return <p className="text-red-600">Admins only.</p>;
  if (loading) return <p>Loading activity...</p>;
  if (error) return <p className="text-red-600">{error}</p>;

  // ---- Render: table ----
  return (
    <section>
      <h1 className="mb-6 text-3xl font-bold text-slate-900">Activity log</h1>
      {entries.length === 0 ? (
        <p className="text-slate-600">No changes yet.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-300">
                <th className="p-2">When</th>
                <th className="p-2">Who</th>
                <th className="p-2">Action</th>
                <th className="p-2">Movie</th>
                <th className="p-2">Fields changed</th>
              </tr>
            </thead>
            <tbody>
              {entries.map((entry) => (
                <tr key={entry.id} className="border-b border-slate-200">
                  <td className="p-2">
                    {new Date(entry.created_at).toLocaleString()}
                  </td>
                  <td className="p-2">{entry.user_email ?? "unknown"}</td>
                  <td className="p-2">{actionLabels[entry.action]}</td>
                  <td className="p-2">{entry.movie_title}</td>
                  <td className="p-2">{describeChange(entry)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}