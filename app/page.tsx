/*
 * File: page.tsx
 * Author: Niko Dewit
 * Date: 2026-12-02
 * Description: This is the home page of the IMR Movie Portal and shows the
 * movie list. It takes no inputs and loads the movies with the useMovies hook
 * and the current user's role with the useUser hook. It passes both to the
 * MovieList component, together with placeholder edit and delete handlers that
 * the add/edit/delete feature will replace. Its output is the page heading and
 * the list of movies, with admin-only buttons shown only to admins.
 */

"use client";

import useMovies from "../hooks/useMovies";
// import useUser from '../hooks/useUser';
import MovieList from "../components/MovieList";
import type { Movie } from "../types/movie";

export default function HomePage() {
  // ---- Data ----
  const { movies, loading, error } = useMovies();
  // const { isAdmin } = useUser();
  const isAdmin = true; // TEMP: replace with useUser() when Dougs hook is merged

  // ---- Placeholder handlers Caelan Replace these ----
  const handleEdit = (movie: Movie) => console.log("edit", movie);
  const handleDelete = (movie: Movie) => console.log("delete", movie);

  // ---- Render ----
  return (
    <section>
      <h1 className="mb-6 text-3xl font-bold text-slate-900">Movies</h1>

      <MovieList
        movies={movies}
        loading={loading}
        error={error}
        isAdmin={isAdmin}
        hasFilters={false}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
    </section>
  );
}
