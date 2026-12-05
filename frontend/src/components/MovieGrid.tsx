import MovieCard from "./MovieCard";
import type { Movie } from "../types/movie";

interface MovieGridProps {
    movies: Movie[];
    watchlist: Movie[];
    onToggleWatchlist: (movie: Movie) => void;
}

function MovieGrid({ movies, watchlist, onToggleWatchlist }: MovieGridProps) {
    return (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:gap-6 lg:grid-cols-5">
            {movies.map((movie) => (
                <MovieCard
                    key={movie.id}
                    movie={movie}
                    saved={watchlist.some((saved) => saved.id === movie.id)}
                    onToggleSave={onToggleWatchlist}
                />
            ))}
        </div>
    );
}

export default MovieGrid;
