/*
 * File: SearchFilterBar.tsx
 * Author: Niko Dewit
 * Date: 2026-12-02
 * Description: This component shows the search box, release-year dropdown, sort
 * dropdown and Clear button above the movie list. It receives the current
 * filters, a setter function, the list of available years and a clear handler
 * as props. Each control displays a value from the filters object and calls the
 * setter with an updated copy when the user changes it. Its output is a
 * responsive row of controls, and it holds no state of its own.
 */

import type { Filters, SortOption } from "../types/movie";

// ---- Props ----
interface SearchFilterBarProps {
  filters: Filters;
  setFilters: (filters: Filters) => void;
  years: number[];
  onClear: () => void;
}

const inputStyle =
  "rounded border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900";

export default function SearchFilterBar({
  filters,
  setFilters,
  years,
  onClear,
}: SearchFilterBarProps) {
  return (
    <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
      {/* ---- Search box ---- */}
      <input
        type="search"
        placeholder="Search title or actor"
        aria-label="Search by title or actor"
        maxLength={100}
        value={filters.search}
        onChange={(e) => setFilters({ ...filters, search: e.target.value })}
        className={`${inputStyle} sm:flex-1`}
      />

      {/* ---- Year filter ---- */}
      <select
        aria-label="Filter by release year"
        value={filters.year}
        onChange={(e) => setFilters({ ...filters, year: e.target.value })}
        className={inputStyle}
      >
        <option value="">All years</option>
        {years.map((year) => (
          <option key={year} value={String(year)}>
            {year}
          </option>
        ))}
      </select>

      {/* ---- Sort ---- */}
      <select
        aria-label="Sort movies"
        value={filters.sortBy}
        onChange={(e) =>
          setFilters({ ...filters, sortBy: e.target.value as SortOption })
        }
        className={inputStyle}
      >
        <option value="title-asc">Title A-Z</option>
        <option value="title-desc">Title Z-A</option>
        <option value="year-desc">Newest first</option>
        <option value="year-asc">Oldest first</option>
      </select>

      {/* ---- Clear ---- */}
      <button
        onClick={onClear}
        className="rounded bg-slate-200 px-4 py-2 text-sm text-slate-800 hover:bg-slate-300"
      >
        Clear filters
      </button>
    </div>
  );
}
