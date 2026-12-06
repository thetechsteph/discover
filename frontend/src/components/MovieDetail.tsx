import { useEffect } from "react";
import MoviePoster from "./MoviePoster";
import type { Movie } from "../types/movie";

// Shown until real details (from TMDB) are added to the movie.
const NO_DESCRIPTION = "Description coming soon.";

interface MovieDetailProps {
    movie: Movie;
    saved: boolean;
    onToggleSave: (movie: Movie) => void;
    onFindSimilar: (title: string) => void;
    onClose: () => void;
}

// The pop-up that opens when you click a poster.
function MovieDetail({ movie, saved, onToggleSave, onFindSimilar, onClose }: MovieDetailProps) {
    const year = movie.releaseDate ? movie.releaseDate.slice(0, 4) : undefined;
    const genre = movie.genres && movie.genres.length > 0 ? movie.genres.join(", ") : "Genre";
    const rating = movie.rating !== undefined ? movie.rating.toFixed(1) : "—";

    // Close with the Escape key
    useEffect(() => {
        function handleKey(event: KeyboardEvent) {
            if (event.key === "Escape") {
                onClose();
            }
        }
        window.addEventListener("keydown", handleKey);
        return () => window.removeEventListener("keydown", handleKey);
    }, [onClose]);

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-ink/50 p-5"
            onClick={onClose}
        >
            <div
                role="dialog"
                aria-modal="true"
                aria-labelledby="movie-detail-title"
                onClick={(event) => event.stopPropagation()}
                className="grid max-h-[90vh] w-full max-w-[680px] gap-8 overflow-auto rounded-sm border border-line bg-card p-6 shadow-[0_24px_64px_rgba(43,38,32,0.25)] sm:grid-cols-[200px_1fr] sm:p-8"
            >
                <div className="w-[200px] max-w-full overflow-hidden rounded-sm border border-line leading-[0]">
                    <MoviePoster title={movie.title} posterUrl={movie.posterUrl} year={year} />
                </div>

                <div>
                    <p className="font-display text-[13px] font-bold uppercase tracking-[0.1em] text-muted">
                        {year ?? "—"} · {genre}
                    </p>
                    <h2 id="movie-detail-title" className="mb-2 mt-1.5 font-display text-4xl font-bold leading-tight">
                        {movie.title}
                    </h2>

                    <p className="flex items-center gap-1.5 text-sm font-medium">
                        <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 text-amber" fill="currentColor" aria-hidden="true">
                            <path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3 6.1 20.6l1.3-6.6L2.5 9.4l6.6-.8z" />
                        </svg>
                        {rating}
                    </p>

                    <p className="my-4 text-muted">{movie.overview ?? NO_DESCRIPTION}</p>

                    <div className="flex flex-wrap gap-3">
                        <button
                            type="button"
                            onClick={() => onFindSimilar(movie.title)}
                            className="h-11 rounded-sm bg-amber px-5 font-display text-[13px] font-bold uppercase tracking-[0.06em]"
                        >
                            Find similar
                        </button>
                        <button
                            type="button"
                            onClick={() => onToggleSave(movie)}
                            aria-pressed={saved}
                            className="h-11 rounded-sm border border-ink px-5 font-display text-[13px] font-bold uppercase tracking-[0.06em]"
                        >
                            {saved ? "Remove from watchlist" : "Add to watchlist"}
                        </button>
                        <button
                            type="button"
                            autoFocus
                            onClick={onClose}
                            className="h-11 rounded-sm border border-line px-5 font-display text-[13px] font-bold uppercase tracking-[0.06em]"
                        >
                            Close
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default MovieDetail;
