// file: components/DeleteConfirm.tsx
// author: Caelan Abugan
// date: 12/02/2026
// this component is the "are you sure?" popup that shows before a movie gets deleted.
// it takes in the movie to delete, a function to run after it's deleted, and a function to cancel.
// when the user clicks delete, it calls deleteMovie and disables the buttons while it's working.
// if the delete fails, it shows the error message inside the popup instead of closing.
// if it works, it calls onDeleted so the page can close the popup and reload the list.

"use client";

import { useState } from "react";
import { deleteMovie, type Movie } from "@/lib/movieActions";

type Props = {
  movie: Movie;
  onDeleted: () => void;
  onCancel: () => void;
};

export default function DeleteConfirm({ movie, onDeleted, onCancel }: Props) {
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState("");

  // actually delete the movie
  async function handleDelete() {
    setDeleting(true);
    setError("");
    try {
      await deleteMovie(movie.id);
      onDeleted();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "something went wrong. please try again.",
      );
      setDeleting(false);
    }
  }

  return (
    // dark background behind the popup
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div
        role="dialog"
        aria-modal="true"
        className="bg-white text-black rounded-lg p-6 max-w-sm w-full"
      >
        <h2 className="text-lg font-semibold mb-2">Delete movie?</h2>
        <p className="mb-4">
          Are you sure you want to delete <strong>{movie.title}</strong>?
          This can&apos;t be undone.
        </p>

        {error && <p className="text-red-600 text-sm mb-3">{error}</p>}

        {/* buttons */}
        <div className="flex justify-end gap-2">
          <button
            type="button"
            onClick={onCancel}
            disabled={deleting}
            className="border rounded px-4 py-2"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleDelete}
            disabled={deleting}
            className="bg-red-600 text-white rounded px-4 py-2 disabled:opacity-50"
          >
            {deleting ? "Deleting..." : "Delete"}
          </button>
        </div>
      </div>
    </div>
  );
}