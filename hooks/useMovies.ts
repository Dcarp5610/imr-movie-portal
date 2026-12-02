/*
 * File: useMovies.ts
 * Author: Niko Dewit
 * Date: 2026-12-01
 * Description: This custom hook loads the list of movies from the Supabase
 * movies table. It takes no inputs and sends one select query ordered by title
 * when the component first appears. It tracks three pieces of state: the movie
 * array, a loading flag and an error message. Its output is an object with
 * those three values plus a reload function that other components call to
 * fetch the latest data after a change.
 */

"use client";

import { useState, useEffect, useCallback } from "react";
import { supabase } from "../lib/supabase";
import type { Movie } from "../types/movie";

interface UseMoviesResult {
  movies: Movie[];
  loading: boolean;
  error: string | null;
  reload: () => Promise<void>;
}

export default function useMovies(): UseMoviesResult {
  // ---- State ----
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // ---- Fetch function ----
  const reload = useCallback(async () => {
    setLoading(true);
    setError(null);

    const { data, error } = await supabase
      .from("movies")
      .select("*")
      .order("title", { ascending: true });

    if (error) {
      setError(error.message);
    } else {
      setMovies((data ?? []) as Movie[]);
    }
    setLoading(false);
  }, []);

  // ---- Load once when the component first appears ----
  useEffect(() => {
    reload();
  }, [reload]);

  return { movies, loading, error, reload };
}
