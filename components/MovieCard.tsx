/*
 * File: MovieCard.tsx
 * Author: Niko Dewit
 * Date: 2026-12-02
 * Description: This component displays a single movie as a card. It receives a
 * movie object, an isAdmin flag and two handler functions as props. It chooses
 * the poster image, falling back to a placeholder when the movie has none, and
 * joins the actors array into a readable string. Its output is a card showing
 * the poster, title, actors and release year, plus Edit and Delete buttons that
 * appear only for admins and report clicks back to the parent component.
 */

import type { Movie } from "../types/movie";

// ---- Props ----
interface MovieCardProps {
  movie: Movie;
  isAdmin: boolean;
  onEdit: (movie: Movie) => void;
  onDelete: (movie: Movie) => void;
}

export default function MovieCard({
  movie,
  isAdmin,
  onEdit,
  onDelete,
}: MovieCardProps) {
  // ---- Choose poster (placeholder if none) ----
  const posterSrc = movie.poster_url || "/placeholder-poster.svg";

  // ---- Render ----
  return (
    <article className="flex flex-col overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm">
      <img
        src={posterSrc}
        alt={`Poster for ${movie.title}`}
        className="aspect-2/3 w-full object-cover"
      />

      <div className="flex flex-1 flex-col gap-1 p-4">
        <h2 className="text-lg font-semibold text-slate-900 wrap-break-word">
          {movie.title}
        </h2>
        <p className="line-clamp-2 text-sm text-slate-600">
          {movie.actors.join(", ")}
        </p>
        <p className="text-sm text-slate-500">{movie.release_year}</p>
      </div>

      {/* ---- Admin-only controls ---- */}
      {isAdmin && (
        <div className="flex gap-2 border-t border-slate-200 p-3">
          <button
            onClick={() => onEdit(movie)}
            className="flex-1 rounded bg-blue-600 px-3 py-2 text-sm text-white hover:bg-blue-700"
          >
            Edit
          </button>
          <button
            onClick={() => onDelete(movie)}
            className="flex-1 rounded bg-red-600 px-3 py-2 text-sm text-white hover:bg-red-700"
          >
            Delete
          </button>
        </div>
      )}
    </article>
  );
}
