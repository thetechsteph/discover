import MoviePoster from "./MoviePoster";
import type { Movie } from "../types/movie";

// Shown until real details (from TMDB) are added to the movie.
const NO_DESCRIPTION = "Description coming soon.";
const NO_GENRES = "Genres coming soon";

interface MovieCardProps {
    movie: Movie;
    saved: boolean;
    onToggleSave: (movie: Movie) => void;
}

function MovieCard({ movie, saved, onToggleSave }: MovieCardProps) {
    const year = movie.releaseDate ? movie.releaseDate.slice(0, 4) : "—";
    const rating = movie.rating !== undefined ? movie.rating.toFixed(1) : "—";
    const hasGenres = movie.genres && movie.genres.length > 0;

    return (
        <article className="flex flex-col overflow-hidden rounded-xl border border-yellow-100 bg-white transition hover:-translate-y-0.5 hover:shadow-md">
            <div className="relative">
                <MoviePoster title={movie.title} posterUrl={movie.posterUrl} />

                <button
                    type="button"
                    onClick={() => onToggleSave(movie)}
                    aria-pressed={saved}
                    aria-label={saved ? `Remove ${movie.title} from watchlist` : `Save ${movie.title} to watchlist`}
                    className={`absolute right-2 top-2 flex h-10 w-10 items-center justify-center rounded-full border transition ${
                        saved
                            ? "border-yellow-500 bg-yellow-500 text-neutral-950"
                            : "border-neutral-200 bg-white/95 text-neutral-700 hover:border-yellow-500"
                    }`}
                >
                    <svg
                        viewBox="0 0 24 24"
                        className="h-5 w-5"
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

            <div className="flex flex-1 flex-col gap-2 p-4">
                <h3 className="font-display text-lg font-bold leading-snug">{movie.title}</h3>

                <div className="flex items-center gap-2 text-sm text-neutral-500">
                    <span>{year}</span>
                    <span aria-hidden="true">·</span>
                    <span className="flex items-center gap-1">
                        <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 text-yellow-500" fill="currentColor" aria-hidden="true">
                            <path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3 6.1 20.6l1.3-6.6L2.5 9.4l6.6-.8z" />
                        </svg>
                        {rating}
                    </span>
                </div>

                <p className={`line-clamp-3 text-sm ${movie.overview ? "text-neutral-600" : "italic text-neutral-500"}`}>
                    {movie.overview ?? NO_DESCRIPTION}
                </p>

                {hasGenres ? (
                    <div className="mt-auto flex flex-wrap gap-1.5 pt-1">
                        {movie.genres?.map((genre) => (
                            <span key={genre} className="rounded-full bg-yellow-50 px-2.5 py-0.5 text-xs text-neutral-700">
                                {genre}
                            </span>
                        ))}
                    </div>
                ) : (
                    <p className="mt-auto pt-1 text-xs italic text-neutral-500">{NO_GENRES}</p>
                )}
            </div>
        </article>
    );
}

export default MovieCard;
