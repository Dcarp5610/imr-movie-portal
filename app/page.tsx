/*
 * File: page.tsx
 * Author: Niko Dewit, Caelan Abugan
 * Date: 2026-12-02
 * Description: This is the home page of the IMR Movie Portal and shows the
 * movie list with search, filter and sort controls. It takes no inputs and
 * loads the movies with the useMovies hook and the user's role with the
 * useUser hook. It keeps the search text, year and sort choice in state and
 * calculates the visible movies from them. Its output is the page heading, the
 * controls and the movie list, with admin-only buttons shown only to admins.
 * It also uses the useMovieActions hook to open the add/edit form and the
 * delete popup, and reloads the list after a movie is saved or deleted.
 */

"use client";

import { useState, useMemo } from "react";
import useMovies from "../hooks/useMovies";
// import useUser from '../hooks/useUser';
import MovieList from "../components/MovieList";
import type { Filters } from "../types/movie";
import SearchFilterBar from "../components/SearchFilterBar";
import { filterAndSortMovies, defaultFilters } from "../lib/filterMovies";
import { useMovieActions } from "../hooks/useMovieActions";

export default function HomePage() {
  // ---- Data ----
  const { movies, loading, error, reload } = useMovies();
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

  // add, edit and delete handlers plus the popups (from useMovieActions)
  const { handleAdd, handleEdit, handleDelete, dialogs } =
    useMovieActions(reload);

  // ---- Render ----
  return (
    <section>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-3xl font-bold text-slate-900">Movies</h1>
        {/* only admins can add movies */}
        {isAdmin && (
          <button
            type="button"
            onClick={handleAdd}
            className="rounded bg-blue-600 px-4 py-2 text-white"
          >
            Add Movie
          </button>
        )}
      </div>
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

      {/* add/edit form and delete popup */}
      {dialogs}
    </section>
  );
}
