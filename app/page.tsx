"use client";

import useMovies from "../hooks/useMovies";
import MovieList from "../components/MovieList";

export default function Home() {
  const { movies, loading, error } = useMovies();

  return (
    <MovieList
      movies={movies}
      loading={loading}
      error={error}
      isAdmin={true}
      hasFilters={false}
      onEdit={(movie) => console.log("edit", movie)}
      onDelete={(movie) => console.log("delete", movie)}
    />
  );
}
