import MovieGrid from "../components/MovieGrid";
import EmptyState from "../components/EmptyState";
import type { Movie } from "../types/movie";

interface WatchlistProps {
  watchlist: Movie[];
  onToggleWatchlist: (movie: Movie) => void;
  onFindMovies: () => void;
}

function Watchlist({ watchlist, onToggleWatchlist, onFindMovies }: WatchlistProps) {
  return (
    <div className="mx-auto max-w-6xl px-5 py-12 md:px-8 md:py-20">
      <h1 className="font-display text-4xl font-bold tracking-tight md:text-6xl">Your watchlist</h1>

      {watchlist.length > 0 && (
        <p className="mt-4 text-lg text-neutral-600">
          {watchlist.length} {watchlist.length === 1 ? "film" : "films"} saved for later.
        </p>
      )}

      <div className="mt-12">
        {watchlist.length === 0 ? (
          <EmptyState
            title="Nothing saved yet"
            message="Tap the bookmark on any film to save it here."
          >
            <button
              type="button"
              onClick={onFindMovies}
              className="rounded-lg bg-yellow-500 px-6 py-3 font-semibold text-neutral-950 transition hover:bg-yellow-600"
            >
              Find a film
            </button>
          </EmptyState>
        ) : (
          <MovieGrid
            movies={watchlist}
            watchlist={watchlist}
            onToggleWatchlist={onToggleWatchlist}
          />
        )}
      </div>
    </div>
  );
}

export default Watchlist;
