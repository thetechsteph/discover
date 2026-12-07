import { useEffect, useState } from "react";
import MovieGrid from "../components/MovieGrid";
import { getExploreMovies } from "../services/api";
import type { Movie } from "../types/movie";

interface ExploreProps {
  watchlist: Movie[];
  onToggleWatchlist: (movie: Movie) => void;
  onOpenMovie: (movie: Movie) => void;
}

function Explore({ watchlist, onToggleWatchlist, onOpenMovie }: ExploreProps) {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [genre, setGenre] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchMovies() {
      try {
        const data = await getExploreMovies();
        setMovies(data.movies);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Something went wrong."
        );
      } finally {
        setLoading(false);
      }
    }

    fetchMovies();
  }, []);

  const genres = [
    "All",
    ...new Set(movies.flatMap((movie) => movie.genres ?? []))
  ];

  const visibleFilms = movies.filter(
    (movie) => genre === "All" || movie.genres?.includes(genre)
  );

  return (
    <div className="mx-auto max-w-[1200px] px-5 py-14 md:px-10 md:py-[72px]">
      <p className="font-display text-[13px] font-bold uppercase tracking-[0.1em] text-muted">
        Explore
      </p>

      <h1 className="mb-9 mt-3.5 font-display text-[clamp(44px,5.4vw,68px)] font-bold leading-[1.05] tracking-[-0.01em]">
        Every film, one place.
      </h1>

      {!loading && !error && (
        <div className="mb-9 flex flex-wrap gap-2" role="group" aria-label="Filter by genre">
          {genres.map((name) => (
            <button
              key={name}
              type="button"
              onClick={() => setGenre(name)}
              aria-pressed={name === genre}
              className={`min-h-10 rounded-sm border px-4 py-2 text-sm font-medium transition ${
                name === genre
                  ? "border-ink bg-ink text-paper"
                  : "border-line bg-card hover:border-ink"
              }`}
            >
              {name}
            </button>
          ))}
        </div>
      )}

      {loading && (
        <p className="text-muted">Loading movies...</p>
      )}

      {error && (
        <p className="text-red-600">{error}</p>
      )}

      {!loading && !error && (
        <MovieGrid
          movies={visibleFilms}
          watchlist={watchlist}
          onToggleWatchlist={onToggleWatchlist}
          onOpenMovie={onOpenMovie}
        />
      )}
    </div>
  );
}

export default Explore;