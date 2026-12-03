/*
 * File: page.tsx
 * Author: Niko Dewit
 * Date: 2026-12-02
 * Description: This is the home page of the IMR Movie Portal and shows the
 * movie list with search, filter and sort controls. It takes no inputs and
 * loads the movies with the useMovies hook and the user's role with the
 * useUser hook. It keeps the search text, year and sort choice in state and
 * calculates the visible movies from them. Its output is the page heading, the
 * controls and the movie list, with admin-only buttons shown only to admins.
 */

"use client";

import { useState, useMemo } from "react";
import useMovies from "../hooks/useMovies";
// import useUser from '../hooks/useUser';
import MovieList from "../components/MovieList";
import type { Movie, Filters } from "../types/movie";
import SearchFilterBar from "../components/SearchFilterBar";
import { filterAndSortMovies, defaultFilters } from "../lib/filterMovies";

export default function HomePage() {
  // ---- Data ----
  const { movies, loading, error } = useMovies();
  // const { isAdmin } = useUser();
  const isAdmin = true; // TEMP: replace with useUser() when Dougs hook is merged

  // ---- Filter state ----                                              // new block
  const [filters, setFilters] = useState<Filters>(defaultFilters);

  const visibleMovies = useMemo(
    () => filterAndSortMovies(movies, filters),
    [movies, filters],
  );

  const years = useMemo(
    () => [...new Set(movies.map((m) => m.release_year))].sort((a, b) => b - a),
    [movies],
  );

  const hasFilters = filters.search.trim() !== "" || filters.year !== "";

  // ---- Placeholder handlers Caelan Replace these ----
  const handleEdit = (movie: Movie) => console.log("edit", movie);
  const handleDelete = (movie: Movie) => console.log("delete", movie);

  // ---- Render ----
  return (
    <section>
      <h1 className="mb-6 text-3xl font-bold text-slate-900">Movies</h1>

      <SearchFilterBar
        filters={filters}
        setFilters={setFilters}
        years={years}
        onClear={() => setFilters(defaultFilters)}
      />

      {!loading && !error && (
        <p className="mb-4 text-sm text-slate-600">
          Showing {visibleMovies.length} of {movies.length} movies
        </p>
      )}

      <MovieList
        movies={visibleMovies}
        loading={loading}
        error={error}
        isAdmin={isAdmin}
        hasFilters={hasFilters}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
    </section>
  );
}
