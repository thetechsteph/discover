import { useState } from "react";
import MovieGrid from "../components/MovieGrid";
import { films } from "../data/starterTitles";
import type { Movie } from "../types/movie";

interface ExploreProps {
  watchlist: Movie[];
  onToggleWatchlist: (movie: Movie) => void;
  onOpenMovie: (movie: Movie) => void;
}

// Genre buttons are made from the genres in the films list
const genres = ["All", ...new Set(films.map((film) => film.genres?.[0] ?? ""))];

function Explore({ watchlist, onToggleWatchlist, onOpenMovie }: ExploreProps) {
  const [genre, setGenre] = useState("All");

  const visibleFilms = films.filter((film) => genre === "All" || film.genres?.[0] === genre);

  return (
    <div className="mx-auto max-w-[1200px] px-5 py-14 md:px-10 md:py-[72px]">
      <p className="font-display text-[13px] font-bold uppercase tracking-[0.1em] text-muted">Explore</p>
      <h1 className="mb-9 mt-3.5 font-display text-[clamp(44px,5.4vw,68px)] font-bold leading-[1.05] tracking-[-0.01em]">
        Every film, one place.
      </h1>

      <div className="mb-9 flex flex-wrap gap-2" role="group" aria-label="Filter by genre">
        {genres.map((name) => (
          <button
            key={name}
            type="button"
            onClick={() => setGenre(name)}
            aria-pressed={name === genre}
            className={`min-h-10 rounded-sm border px-4 py-2 text-sm font-medium transition ${
              name === genre ? "border-ink bg-ink text-paper" : "border-line bg-card hover:border-ink"
            }`}
          >
            {name}
          </button>
        ))}
      </div>

      <MovieGrid
        movies={visibleFilms}
        watchlist={watchlist}
        onToggleWatchlist={onToggleWatchlist}
        onOpenMovie={onOpenMovie}
      />
    </div>
  );
}

export default Explore;
