// file: hooks/useMovieActions.tsx
// author: Caelan Abugan
// date: 12/02/2026
// this hook connects the movie list to the add/edit form and the delete popup.
// it takes in the reload function from useMovies so the list can refresh after a change.
// it keeps track of which movie is being edited or deleted, and whether the form is open.
// it returns handleAdd, handleEdit and handleDelete for the page's buttons, plus the dialogs to show on the page.
// the page just puts {dialogs} somewhere in its jsx and passes the handlers to the list and add button.

"use client";

import { useState } from "react";
import MovieForm from "@/components/MovieForm";
import DeleteConfirm from "@/components/DeleteConfirm";
import type { Movie } from "@/lib/movieActions";

export function useMovieActions(reload: () => void | Promise<void>) {
  const [showForm, setShowForm] = useState(false);
  const [editingMovie, setEditingMovie] = useState<Movie | null>(null);
  const [deletingMovie, setDeletingMovie] = useState<Movie | null>(null);

  // open the form empty for a new movie
  function handleAdd() {
    setEditingMovie(null);
    setShowForm(true);
  }

  // open the form filled in with this movie
  function handleEdit(movie: Movie) {
    setEditingMovie(movie);
    setShowForm(true);
  }

  // open the are you sure popup for this movie
  function handleDelete(movie: Movie) {
    setDeletingMovie(movie);
  }

  // close the form and forget which movie was being edited
  function closeForm() {
    setShowForm(false);
    setEditingMovie(null);
  }

  // the popups the page shows, only one is open at a time
  const dialogs = (
    <>
      {showForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white text-black rounded-lg w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <MovieForm
              movie={editingMovie}
              onSaved={() => {
                closeForm();
                reload();
              }}
              onCancel={closeForm}
            />
          </div>
        </div>
      )}

      {deletingMovie && (
        <DeleteConfirm
          movie={deletingMovie}
          onDeleted={() => {
            setDeletingMovie(null);
            reload();
          }}
          onCancel={() => setDeletingMovie(null)}
        />
      )}
    </>
  );

  return { handleAdd, handleEdit, handleDelete, dialogs };
}