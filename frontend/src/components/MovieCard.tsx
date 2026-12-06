import MoviePoster from "./MoviePoster";
import type { Movie } from "../types/movie";

// Shown until real details (from TMDB) are added to the movie.
const NO_GENRE = "Genre";
const NO_DESCRIPTION = "Description coming soon.";

interface MovieCardProps {
    movie: Movie;
    saved: boolean;
    onToggleSave: (movie: Movie) => void;
    onOpen: (movie: Movie) => void;
    showDescription?: boolean;
}

function MovieCard({ movie, saved, onToggleSave, onOpen, showDescription = false }: MovieCardProps) {
    const year = movie.releaseDate ? movie.releaseDate.slice(0, 4) : undefined;
    const genre = movie.genres && movie.genres.length > 0 ? movie.genres[0] : NO_GENRE;
    const rating = movie.rating !== undefined ? movie.rating.toFixed(1) : "—";

    return (
        <article className="flex min-w-0 flex-col gap-3">
            <div className="group relative">
                <button
                    type="button"
                    onClick={() => onOpen(movie)}
                    aria-label={`${movie.title}, details`}
                    className="block w-full overflow-hidden rounded-sm border border-line bg-card leading-[0] shadow-[0_1px_2px_rgba(43,38,32,0.06),0_6px_18px_rgba(43,38,32,0.06)] transition hover:-translate-y-0.5 hover:shadow-[0_2px_4px_rgba(43,38,32,0.06),0_12px_28px_rgba(43,38,32,0.12)]"
                >
                    <MoviePoster title={movie.title} posterUrl={movie.posterUrl} year={year} />
                </button>

                <button
                    type="button"
                    onClick={() => onToggleSave(movie)}
                    aria-pressed={saved}
                    aria-label={saved ? `Remove ${movie.title} from watchlist` : `Add ${movie.title} to watchlist`}
                    className={`absolute right-2 top-2 grid h-9 w-9 place-items-center rounded-full border transition focus-visible:opacity-100 group-hover:opacity-100 [@media(hover:none)]:opacity-100 ${
                        saved ? "border-amber bg-amber opacity-100" : "border-line bg-card/95 opacity-0"
                    }`}
                >
                    <svg
                        viewBox="0 0 24 24"
                        className="h-4 w-4"
                        fill={saved ? "currentColor" : "none"}
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinejoin="round"
                        aria-hidden="true"
                    >
                        <path d="M6 3h12v18l-6-4-6 4z" />
                    </svg>
                </button>
            </div>

            <div className="flex flex-col gap-0.5">
                <button
                    type="button"
                    onClick={() => onOpen(movie)}
                    className="text-left font-display text-[17px] font-bold leading-tight underline-offset-4 hover:underline hover:decoration-amber hover:decoration-2"
                >
                    {movie.title}
                </button>

                <span className="text-sm text-muted">
                    {year ?? "—"} · {genre}
                </span>

                <span className="flex items-center gap-1.5 text-sm font-medium">
                    <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 text-amber" fill="currentColor" aria-hidden="true">
                        <path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3 6.1 20.6l1.3-6.6L2.5 9.4l6.6-.8z" />
                    </svg>
                    {rating}
                </span>

                {showDescription && (
                    <p className="mt-1 line-clamp-3 text-sm leading-snug text-muted">
                        {movie.overview ?? NO_DESCRIPTION}
                    </p>
                )}
            </div>
        </article>
    );
}

export default MovieCard;
