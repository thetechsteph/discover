import MovieGrid from "../components/MovieGrid";
import EmptyState from "../components/EmptyState";
import type { Movie } from "../types/movie";

interface WatchlistProps {
  watchlist: Movie[];
  onToggleWatchlist: (movie: Movie) => void;
  onOpenMovie: (movie: Movie) => void;
  onFindMovies: () => void;
}

function Watchlist({ watchlist, onToggleWatchlist, onOpenMovie, onFindMovies }: WatchlistProps) {
  return (
    <div className="mx-auto min-h-[60vh] max-w-[1200px] px-5 py-14 md:px-10 md:py-[72px]">
      <p className="font-display text-[13px] font-bold uppercase tracking-[0.1em] text-muted">Saved for later</p>
      <h1 className="mb-9 mt-3.5 font-display text-[clamp(44px,5.4vw,68px)] font-bold leading-[1.05] tracking-[-0.01em]">
        Your watchlist
      </h1>

      {watchlist.length === 0 ? (
        <EmptyState title="Nothing saved yet" message="Tap the bookmark on any poster to keep it here.">
          <button
            type="button"
            onClick={onFindMovies}
            className="h-11 rounded-sm bg-amber px-6 font-display text-[13px] font-bold uppercase tracking-[0.06em]"
          >
            Find a film
          </button>
        </EmptyState>
      ) : (
        <MovieGrid
          movies={watchlist}
          watchlist={watchlist}
          onToggleWatchlist={onToggleWatchlist}
          onOpenMovie={onOpenMovie}
        />
      )}
    </div>
  );
}

export default Watchlist;
