import { useEffect, useRef, useState } from "react";
import SearchBar from "../components/SearchBar";
import MovieRail from "../components/MovieRail";
import MovieCard from "../components/MovieCard";
import MovieGridSkeleton from "../components/MovieGridSkeleton";
import ErrorMessage from "../components/ErrorMessage";
import EmptyState from "../components/EmptyState";
import { quickPicks } from "../data/starterTitles";
import type { Movie } from "../types/movie";
import { getExploreMovies } from "../services/api";

interface HomeProps {
  searchedTitle: string;
  recommendations: Movie[];
  loading: boolean;
  error: string;
  watchlist: Movie[];
  sourceMovie: Movie | null;
  onSearch: (title: string) => void;
  onToggleWatchlist: (movie: Movie) => void;
  onOpenMovie: (movie: Movie) => void;
}

const eyebrow = "font-display text-[13px] font-bold uppercase tracking-[0.1em] text-muted";
const sectionTitle = "font-display text-[clamp(34px,3.8vw,48px)] font-bold leading-[1.1] tracking-[-0.01em]";

function Home({
  searchedTitle,
  recommendations,
  sourceMovie,
  loading,
  error,
  watchlist,
  onSearch,
  onToggleWatchlist,
  onOpenMovie,
}: HomeProps) {
  // What is typed in the search box. Starts as the last search, so it isn't lost.
  const [query, setQuery] = useState(searchedTitle);
  const [featuredMovies, setFeaturedMovies] = useState<Movie[]>([]);
  const recsRef = useRef<HTMLElement>(null);

   useEffect(() => {
  async function fetchFeaturedMovies() {
    try {
      const data = await getExploreMovies();
      setFeaturedMovies(data.movies.slice(0, 10));
    } catch (error) {
      console.error("Failed to load featured movies:", error);
    }
  }

  fetchFeaturedMovies();
}, []);

  // After a search, scroll down to the recommendations
  useEffect(() => {
    if (searchedTitle) {
      recsRef.current?.scrollIntoView();
    }
  }, [searchedTitle]);

 

  function handleQuickPick(title: string) {
    setQuery(title);
    onSearch(title);
  }

  const hasSearched = searchedTitle !== "";
  const noResults = hasSearched && !loading && !error && recommendations.length === 0;


  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden pb-16 pt-14 md:pb-[88px] md:pt-24">
        {/* Light beam from the Discover logo */}
        <div
          aria-hidden="true"
          className="absolute left-[58%] right-0 top-[92px] hidden h-[300px] bg-amber [clip-path:polygon(0_44%,100%_0,100%_100%,0_56%)] min-[1100px]:block"
        />

        <div className="relative mx-auto max-w-[1200px] px-5 md:px-10">
          <p className={eyebrow}>Fade in: AI-powered recommendations</p>

          <h1 className="mb-5 mt-[18px] max-w-[15ch] font-display text-[clamp(42px,5.8vw,78px)] font-bold leading-[1.04] tracking-[-0.01em]">
            Find your next favourite film.
          </h1>

          <p className="mb-10 max-w-[30em] text-xl text-muted">
            Discover movies based on the films you already love.
          </p>

          <div className="max-w-[720px]">
            <SearchBar value={query} onChange={setQuery} onSearch={onSearch} loading={loading} />

            <p className="mt-3.5 min-h-[22px] text-sm text-muted">
              Try{" "}
              {quickPicks.map((title, index) => (
                <span key={title}>
                  <button
                    type="button"
                    onClick={() => handleQuickPick(title)}
                    className="border-b border-line text-ink hover:border-amber"
                  >
                    {title}
                  </button>
                  {index < quickPicks.length - 1 ? ", " : "."}
                </span>
              ))}
            </p>
          </div>
        </div>
      </section>

      {/* Row of films to start from */}
      <section className="pb-[72px]">
        <div className="mx-auto max-w-[1200px] px-5 md:px-10">
          <MovieRail
            eyebrow="Scene 1 · Now showing"
            title="Movies worth discovering"
            movies={featuredMovies}
            watchlist={watchlist}
            onToggleWatchlist={onToggleWatchlist}
            onOpenMovie={onOpenMovie}
          />
        </div>
      </section>

      {/* Recommendations */}
      <section ref={recsRef} className="scroll-mt-24 border-y border-line bg-card py-[72px]">
        <div className="mx-auto max-w-[1200px] px-5 md:px-10">
          <p className={eyebrow}>Scene 2 · The recommendation</p>
          <h2 className={`mb-3 mt-3.5 ${sectionTitle}`}>One movie. Five new discoveries.</h2>
          <p className="mb-7 max-w-[34em] text-muted">
            Pick a film you love and see five others worth watching next.
          </p>

          <div className="mb-10 flex flex-wrap gap-2" role="group" aria-label="Choose a film you love">
            {quickPicks.map((title) => (
              <button
                key={title}
                type="button"
                onClick={() => handleQuickPick(title)}
                aria-pressed={title === searchedTitle}
                className={`min-h-10 rounded-sm border px-4 py-2 text-sm font-medium transition ${
                  title === searchedTitle
                    ? "border-ink bg-ink text-paper"
                    : "border-line bg-paper hover:border-ink"
                }`}
              >
                {title}
              </button>
            ))}
          </div>

          {/* Loading */}
          {loading && (
            <div aria-busy="true">
              <p role="status" className="mb-6 text-muted">
                Finding movies like “{searchedTitle}”…
              </p>
              <MovieGridSkeleton />
            </div>
          )}

          {/* Error */}
          {error && <ErrorMessage message={error} onRetry={() => onSearch(searchedTitle)} />}

          {/* Search worked but nothing came back */}
          {noResults && (
            <EmptyState
              title="No recommendations yet"
              message={`We found nothing similar to “${searchedTitle}”. Try another film.`}
            />
          )}

          {/* Before the first search */}
          {!hasSearched && (
            <EmptyState
              title="Your discoveries will appear here"
              message="Search for a film above, or pick one of these to begin."
            />
          )}

          {/* Results: the film you searched, then its recommendations */}
          {recommendations.length > 0 && (
            <div className="grid items-start gap-12 lg:grid-cols-[200px_1fr]">
              <div className="flex max-w-[200px] flex-col gap-2.5">
                <p className={eyebrow}>Because you loved</p>
                {sourceMovie && (
                    <MovieCard
                      movie={sourceMovie}
                      saved={watchlist.some((saved) => saved.title === sourceMovie.title)}
                      onToggleSave={onToggleWatchlist}
                      onOpen={onOpenMovie}
                    />
                 )}
              </div>

              <div className="relative grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-5 lg:before:absolute lg:before:-left-7 lg:before:bottom-0 lg:before:top-0 lg:before:w-px lg:before:bg-line">
                {recommendations.map((movie) => (
                  <MovieCard
                    key={movie.id}
                    movie={movie}
                    saved={watchlist.some((saved) => saved.title === movie.title)}
                    onToggleSave={onToggleWatchlist}
                    onOpen={onOpenMovie}
                    showDescription
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}

export default Home;
