import { useRef } from "react";
import MovieCard from "./MovieCard";
import type { Movie } from "../types/movie";

interface MovieRailProps {
    eyebrow: string;
    title: string;
    movies: Movie[];
    watchlist: Movie[];
    onToggleWatchlist: (movie: Movie) => void;
    onOpenMovie: (movie: Movie) => void;
}

const arrowButton =
    "grid h-10 w-10 place-items-center rounded-full border border-line bg-card transition hover:border-ink";

// A row of posters you can scroll sideways, with arrow buttons.
function MovieRail({ eyebrow, title, movies, watchlist, onToggleWatchlist, onOpenMovie }: MovieRailProps) {
    const railRef = useRef<HTMLDivElement>(null);

    function scroll(direction: number) {
        railRef.current?.scrollBy({ left: direction * 624, behavior: "smooth" });
    }

    return (
        <div>
            <div className="mb-6 flex items-end justify-between gap-6">
                <div>
                    <p className="font-display text-[13px] font-bold uppercase tracking-[0.1em] text-muted">{eyebrow}</p>
                    <h2 className="mt-3 font-display text-[clamp(34px,3.8vw,48px)] font-bold leading-[1.1] tracking-[-0.01em]">
                        {title}
                    </h2>
                </div>

                <div className="flex shrink-0 gap-2.5">
                <button type="button" onClick={() => scroll(-1)} aria-label="Scroll left" className={arrowButton}>
                    <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M15 5l-7 7 7 7" />
                    </svg>
                </button>
                <button type="button" onClick={() => scroll(1)} aria-label="Scroll right" className={arrowButton}>
                    <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M9 5l7 7-7 7" />
                    </svg>
                </button>
                </div>
            </div>

            <div
                ref={railRef}
                tabIndex={0}
                aria-label={title}
                className="-mx-5 flex snap-x snap-proximity scroll-px-5 gap-6 overflow-x-auto px-5 pb-6 pt-1 [scrollbar-width:none] md:-mx-10 md:scroll-px-10 md:px-10 [&::-webkit-scrollbar]:hidden"
            >
                {movies.map((movie) => (
                    <div key={movie.id} className="w-[200px] shrink-0 snap-start">
                        <MovieCard
                            movie={movie}
                            saved={watchlist.some((saved) => saved.title === movie.title)}
                            onToggleSave={onToggleWatchlist}
                            onOpen={onOpenMovie}
                        />
                    </div>
                ))}
            </div>
        </div>
    );
}

export default MovieRail;
