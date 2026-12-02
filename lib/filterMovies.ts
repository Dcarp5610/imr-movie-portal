/*
 * File: filterMovies.ts
 * Author: Niko Dewit
 * Date: 2026-12-02
 * Description: This module contains the pure logic for searching, filtering and
 * sorting the movie list. It receives the full array of movies and a Filters
 * object holding the search text, selected year and sort option. It trims and
 * lowercases the search text, keeps only movies whose title or any actor
 * matches and whose year matches, then sorts a copy of the result. Its output
 * is a new array of movies to display, and the original array is never changed.
 */

import type { Movie, Filters } from "../types/movie";

// ---- Starting values (also used by the Clear button) ----
export const defaultFilters: Filters = {
  search: "",
  year: "",
  sortBy: "title-asc",
};

// ---- Filter and sort ----
export function filterAndSortMovies(
  movies: Movie[],
  { search, year, sortBy }: Filters,
): Movie[] {
  const term = search.trim().toLowerCase();

  const filtered = movies.filter((movie) => {
    const matchesSearch =
      term === "" ||
      movie.title.toLowerCase().includes(term) ||
      movie.actors.some((actor) => actor.toLowerCase().includes(term));

    const matchesYear = year === "" || String(movie.release_year) === year;

    return matchesSearch && matchesYear;
  });

  // sort() changes the array it is called on
  return [...filtered].sort((a, b) => {
    switch (sortBy) {
      case "title-desc":
        return b.title.localeCompare(a.title);
      case "year-desc":
        return b.release_year - a.release_year;
      case "year-asc":
        return a.release_year - b.release_year;
      default:
        return a.title.localeCompare(b.title);
    }
  });
}
