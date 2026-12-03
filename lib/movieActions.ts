// file: lib/movieActions.ts
// author: Caelan Abugan
// date: 12/01/2026
// this file has the functions that add, edit and delete movies in the supabase database.
// each function takes in the movie data from the form (and the movie id for edit and delete).
// it uploads the poster first if there is one, cleans up the data, then sends it to the movies table.
// if supabase rejects it (bad data or not an admin), it turns the error into a simple message the user can read.
// nothing is returned when it works, it just throws an error with a friendly message when it doesn't.

import { supabase } from "./supabase";
import { uploadPoster } from "./uploadPoster";
import { cleanMovie, type MovieInput } from "./validateMovie";

// what a movie looks like coming back from the database
export type Movie = {
  id: number | string;
  title: string;
  actors: string[];
  release_year: number;
  poster_url: string | null;
  created_at?: string;
};

// turns supabase error codes into messages a normal person can understand
function friendlyError(error: { code?: string; message: string }): string {
  if (error.code === "23514") return "the database rejected this movie. check the title, year and actors.";
  if (error.code === "42501") return "you don't have permission to do that. only admins can change movies.";
  return "something went wrong. please try again.";
}

// uploads the poster if one was picked, returns the url or null
async function handlePoster(poster?: File | null): Promise<string | null> {
  if (!poster) return null;
  try {
    return await uploadPoster(poster);
  } catch {
    throw new Error("the poster couldn't be uploaded. try a different image.");
  }
}

// add
export async function addMovie(input: MovieInput): Promise<void> {
  const posterUrl = await handlePoster(input.poster);

  const { data, error } = await supabase
    .from("movies")
    .insert({ ...cleanMovie(input), poster_url: posterUrl })
    .select();

  if (error) throw new Error(friendlyError(error));
  if (!data || data.length === 0) throw new Error("the movie wasn't added. only admins can add movies.");
}

// edit
// keeps the old poster unless a new one was picked
export async function updateMovie(id: Movie["id"], input: MovieInput, oldPosterUrl: string | null): Promise<void> {
  const newPosterUrl = await handlePoster(input.poster);

  const { data, error } = await supabase
    .from("movies")
    .update({ ...cleanMovie(input), poster_url: newPosterUrl ?? oldPosterUrl })
    .eq("id", id)
    .select();

  if (error) throw new Error(friendlyError(error));
  // supabase doesn't error when row level security blocks an update, it just changes 0 rows
  if (!data || data.length === 0) throw new Error("the movie wasn't updated. only admins can edit movies.");
}

// delete
export async function deleteMovie(id: Movie["id"]): Promise<void> {
  const { data, error } = await supabase.from("movies").delete().eq("id", id).select();

  if (error) throw new Error(friendlyError(error));
  if (!data || data.length === 0) throw new Error("the movie wasn't deleted. only admins can delete movies.");
}