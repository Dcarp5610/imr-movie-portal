"use client";

import useMovies from "../hooks/useMovies";

export default function Home() {
  const { movies, loading, error } = useMovies();

  console.log({ movies, loading, error });

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;
  return <pre className="text-sm">{JSON.stringify(movies, null, 2)}</pre>;
}
