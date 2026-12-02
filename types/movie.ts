export interface Movie {
  id: number;
  title: string;
  actors: string[];
  release_year: number;
  poster_url: string | null;
  created_at: string;
}

export type SortOption = "title-asc" | "title-desc" | "year-desc" | "year-asc";

export interface Filters {
  search: string;
  year: string;
  sortBy: SortOption;
}
