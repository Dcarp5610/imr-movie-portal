/*
 * File: movie.ts
 * Author: Niko Dewit
 * Date: 2026-12-02
 * Description: This file defines the shared TypeScript types used across the
 * IMR Movie Portal. It takes no inputs and runs no code, since types exist only
 * at compile time. It describes the shape of a movie row from Supabase, the
 * filter settings used by the search bar and the allowed sort options. Its
 * output is a set of exported types that every team member imports so the
 * whole project agrees on the data format.
 */

export interface Movie {
  id: number;
  title: string;
  actors: string[];
  release_year: number;
  poster_url: string | null;
  created_at: string;
}

export type SortOption = "title-asc" | "title-desc" | "year-desc" | "year-asc";

export interface Filters {
  search: string;
  year: string;
  sortBy: SortOption;
}
