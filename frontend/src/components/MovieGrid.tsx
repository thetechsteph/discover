import MovieCard from "./MovieCard";
import type { Movie } from "../types/movie";

interface MovieGridProps {
    movies: Movie[];
    watchlist: Movie[];
    onToggleWatchlist: (movie: Movie) => void;
    onOpenMovie: (movie: Movie) => void;
}

// A wrapping grid of poster cards. Used on Explore and Watchlist.
function MovieGrid({ movies, watchlist, onToggleWatchlist, onOpenMovie }: MovieGridProps) {
    return (
        <div className="grid grid-cols-[repeat(auto-fill,minmax(160px,1fr))] gap-x-6 gap-y-9">
            {movies.map((movie) => (
                <MovieCard
                    key={movie.id}
                    movie={movie}
                    saved={watchlist.some((saved) => saved.title === movie.title)}
                    onToggleSave={onToggleWatchlist}
                    onOpen={onOpenMovie}
                />
            ))}
        </div>
    );
}

export default MovieGrid;
