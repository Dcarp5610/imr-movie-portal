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

// ---- Return type (the contract with other team members) ----
interface UseMoviesResult {
  movies: Movie[];
  loading: boolean;
  error: string | null;
  reload: () => Promise<void>;
}

// ---- Query (shared by the first load and reload) ----
function fetchMovies() {
  return supabase
    .from("movies")
    .select("*")
    .order("title", { ascending: true });
}

export default function useMovies(): UseMoviesResult {
  // ---- State (loading starts true, so the first load needs no setLoading) ----
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // ---- Reload (called by other components after add, edit or delete) ----
  const reload = useCallback(async () => {
    setLoading(true);
    setError(null);

    const { data, error } = await fetchMovies();

    if (error) {
      setError(error.message);
    } else {
      setMovies((data ?? []) as Movie[]);
    }
    setLoading(false);
  }, []);

  // ---- First load when the component appears ----
  useEffect(() => {
    let ignore = false; // set to true if the component goes away mid-fetch

    fetchMovies().then(({ data, error }) => {
      if (ignore) return;
      if (error) {
        setError(error.message);
      } else {
        setMovies((data ?? []) as Movie[]);
      }
      setLoading(false);
    });

    return () => {
      ignore = true;
    };
  }, []);

  return { movies, loading, error, reload };
}
