export interface Movie {
  id: number;
  title: string;
  actors: string[];
  release_year: number;
  poster_url: string | null;
  created_at: string;
}
