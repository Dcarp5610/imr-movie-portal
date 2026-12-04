// file: components/MovieForm.tsx
// author: Caelan Abugan
// date: 12/01/2026
// this is the one form used for both adding a new movie and editing an existing one.
// it takes in a movie (null means add mode, a movie means edit mode), plus functions for when it saves or gets cancelled.
// the user fills in the title, release year, actors and an optional poster, and sees a preview of the poster.
// when they submit, it checks everything with validateMovie and shows errors under each field if something is wrong.
// if it's all good, it saves to the database with addMovie or updateMovie and calls onSaved so the list can reload.

"use client";

import {
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
} from "react";
import ActorsInput from "./ActorsInput";
import { validateMovie, type MovieErrors } from "@/lib/validateMovie";
import { addMovie, updateMovie, type Movie } from "@/lib/movieActions";

type Props = {
  movie: Movie | null;
  onSaved: () => void;
  onCancel: () => void;
};

export default function MovieForm({ movie, onSaved, onCancel }: Props) {
  const isEditing = movie !== null;

  // form state
  const [title, setTitle] = useState(movie?.title ?? "");
  const [releaseYear, setReleaseYear] = useState(
    movie ? String(movie.release_year) : "",
  );
  const [actors, setActors] = useState<string[]>(movie?.actors ?? []);
  const [poster, setPoster] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(
    movie?.poster_url ?? null,
  );

  const [errors, setErrors] = useState<MovieErrors>({});
  const [submitError, setSubmitError] = useState("");
  const [saving, setSaving] = useState(false);

  // lets the choose poster button open the hidden file picker
  const posterInputRef = useRef<HTMLInputElement>(null);

  // refill the form if a different movie gets passed in
  useEffect(() => {
    setTitle(movie?.title ?? "");
    setReleaseYear(movie ? String(movie.release_year) : "");
    setActors(movie?.actors ?? []);
    setPoster(null);
    setPreview(movie?.poster_url ?? null);
    setErrors({});
    setSubmitError("");
  }, [movie]);

  // make a preview link for a newly picked poster, and clean it up after
  useEffect(() => {
    if (!poster) return;
    const url = URL.createObjectURL(poster);
    setPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [poster]);

  // poster picker
  function handlePosterChange(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0] ?? null;
    setPoster(file);

    // check the file right away so the user knows before submitting
    const posterError = validateMovie({
      title: "x",
      releaseYear: 2000,
      actors: ["x"],
      poster: file,
    }).poster;
    setErrors((prev) => ({ ...prev, poster: posterError }));
  }

  // submit
  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSubmitError("");

    const input = { title, releaseYear, actors, poster };
    const foundErrors = validateMovie(input);
    setErrors(foundErrors);

    // stop if anything is wrong
    if (Object.keys(foundErrors).length > 0) return;

    setSaving(true);
    try {
      if (movie) {
        await updateMovie(movie.id, input, movie.poster_url);
      } else {
        await addMovie(input);
      }
      onSaved();
    } catch (err) {
      setSubmitError(
        err instanceof Error
          ? err.message
          : "something went wrong. please try again.",
      );
    } finally {
      setSaving(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="flex flex-col gap-4 border rounded-lg p-6 max-w-lg"
    >
      <h2 className="text-xl font-semibold">
        {isEditing ? "Edit Movie" : "Add Movie"}
      </h2>

      {/* title */}
      <div>
        <label htmlFor="title" className="block font-medium mb-1">
          Title
        </label>
        <input
          id="title"
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full border rounded px-3 py-2"
        />
        {errors.title && (
          <p className="text-red-600 text-sm mt-1">{errors.title}</p>
        )}
      </div>

      {/* release year */}
      <div>
        <label htmlFor="release-year" className="block font-medium mb-1">
          Release Year
        </label>
        <input
          id="release-year"
          type="text"
          inputMode="numeric"
          maxLength={4}
          value={releaseYear}
          onChange={(e) => setReleaseYear(e.target.value)}
          placeholder="e.g. 1999"
          className="w-full border rounded px-3 py-2"
        />
        {errors.releaseYear && (
          <p className="text-red-600 text-sm mt-1">{errors.releaseYear}</p>
        )}
      </div>

      {/* actors */}
      <ActorsInput actors={actors} onChange={setActors} error={errors.actors} />

      {/* poster */}
      <div>
        <label htmlFor="poster" className="block font-medium mb-1">
          Poster (optional)
        </label>

        {/* the real file picker is hidden, the button opens it */}
        <input
          id="poster"
          ref={posterInputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          onChange={handlePosterChange}
          className="hidden"
        />
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => posterInputRef.current?.click()}
            className="border rounded px-4 py-2 hover:bg-gray-100"
          >
            {preview ? "Change Poster" : "Choose Poster"}
          </button>
          <span className="text-sm text-gray-600">
            {poster
              ? poster.name
              : preview
                ? "current poster"
                : "no file chosen"}
          </span>
        </div>
        <p className="text-gray-500 text-xs mt-1">
          JPG, PNG or WebP, under 2 MB
        </p>
        {errors.poster && (
          <p className="text-red-600 text-sm mt-1">{errors.poster}</p>
        )}
        {preview && !errors.poster && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={preview}
            alt="poster preview"
            className="mt-2 w-32 rounded border"
          />
        )}
      </div>

      {/* error from the database */}
      {submitError && <p className="text-red-600 text-sm">{submitError}</p>}

      {/* buttons */}
      <div className="flex justify-end gap-2">
        <button
          type="button"
          onClick={onCancel}
          disabled={saving}
          className="border rounded px-4 py-2"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={saving}
          className="bg-blue-600 text-white rounded px-4 py-2 disabled:opacity-50"
        >
          {saving ? "Saving..." : isEditing ? "Save Changes" : "Add Movie"}
        </button>
      </div>
    </form>
  );
}