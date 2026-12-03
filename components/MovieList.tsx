/*
 * File: MovieList.tsx
 * Author: Niko Dewit
 * Date: 2026-12-02
 * Description: This component displays the list of movies on the home page. It
 * receives the movies array, loading and error flags, a hasFilters flag, an
 * isAdmin flag and edit/delete handler functions as props. It checks the
 * loading, error and empty states in that order before rendering the grid of
 * movie cards. Its output is a status message or a responsive grid of cards,
 * and it passes Edit and Delete clicks up to the parent through the handlers.
 */

import MovieCard from "./MovieCard";
import type { Movie } from "../types/movie";

// ---- Props ----
interface MovieListProps {
  movies: Movie[];
  loading: boolean;
  error: string | null;
  isAdmin: boolean;
  hasFilters: boolean;
  onEdit: (movie: Movie) => void;
  onDelete: (movie: Movie) => void;
}

export default function MovieList({
  movies,
  loading,
  error,
  isAdmin,
  hasFilters,
  onEdit,
  onDelete,
}: MovieListProps) {
  // ---- Loading state ----
  if (loading) {
    return (
      <p className="py-10 text-center text-slate-600">Loading movies...</p>
    );
  }

  // ---- Error state ----
  if (error) {
    return (
      <p className="rounded border border-red-300 bg-red-50 p-4 text-center text-red-700">
        Could not load movies: {error}
      </p>
    );
  }

  // ---- Empty state ----
  if (movies.length === 0) {
    return (
      <p className="py-10 text-center text-slate-600">
        {hasFilters ? "No movies match your search." : "No movies yet."}
      </p>
    );
  }

  // ---- Movie grid ----
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {movies.map((movie) => (
        <MovieCard
          key={movie.id}
          movie={movie}
          isAdmin={isAdmin}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}
