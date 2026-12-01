// file: lib/validateMovie.ts
// Author: Caelan Abugan
// date: 12/01/2026
// this file checks movie data before it gets saved to the database.
// it takes in the title, release year, list of actors and an optional poster file from the movie form.
// it trims extra spaces and checks each field against the rules (title required, 4 digit year in range, at least one actor, no blank actors, poster type and size).
// it returns an errors object where each key is a field name and the value is the message to show under that field.
// if the errors object is empty, the movie is good to save.

export type MovieInput = {
  title: string;
  releaseYear: string | number;
  actors: string[];
  poster?: File | null;
};

export type MovieErrors = Partial<
  Record<"title" | "releaseYear" | "actors" | "poster", string>
>;

// allowed poster types and max size(2mb)
const allowedTypes = ["image/jpeg", "image/png", "image/webp"];
const maxPosterSize = 2 * 1024 * 1024;

export function validateMovie({
  title,
  releaseYear,
  actors,
  poster,
}: MovieInput): MovieErrors {
  const errors: MovieErrors = {};
  const maxYear = new Date().getFullYear() + 1;

  // title check
  if (!title || !title.trim()) {
    errors.title = "title is required";
  }

  // year check, has to be 4 digits and in range
  const yearText = String(releaseYear).trim();
  if (!/^\d{4}$/.test(yearText)) {
    errors.releaseYear = "year must be 4 digits";
  } else {
    const year = Number(yearText);
    if (year < 1888 || year > maxYear) {
      errors.releaseYear = `year must be between 1888 and ${maxYear}`;
    }
  }

  // actors check, need at least one and none can be blank
  const cleanedActors = (actors || []).map((a) => a.trim());
  if (cleanedActors.length === 0) {
    errors.actors = "add at least one actor";
  } else if (cleanedActors.some((a) => a === "")) {
    errors.actors = "actor names can't be blank";
  }

  // poster check, only if one was picked
  if (poster) {
    if (!allowedTypes.includes(poster.type)) {
      errors.poster = "poster must be a jpg, png or webp";
    } else if (poster.size > maxPosterSize) {
      errors.poster = "poster must be under 2 mb";
    }
  }

  return errors;
}

// cleans up the data before saving (trims spaces, turns year into a number)
export function cleanMovie({ title, releaseYear, actors }: MovieInput) {
  return {
    title: title.trim(),
    release_year: Number(String(releaseYear).trim()),
    actors: actors.map((a) => a.trim()).filter((a) => a !== ""),
  };
}
