import { useState } from "react";
import SearchBar from "../components/SearchBar";
import MovieGrid from "../components/MovieGrid";
import MovieGridSkeleton from "../components/MovieGridSkeleton";
import ErrorMessage from "../components/ErrorMessage";
import EmptyState from "../components/EmptyState";
import { quickPicks } from "../data/starterTitles";
import type { Movie } from "../types/movie";

interface HomeProps {
  searchedTitle: string;
  recommendations: Movie[];
  loading: boolean;
  error: string;
  watchlist: Movie[];
  onSearch: (title: string) => void;
  onToggleWatchlist: (movie: Movie) => void;
}

const steps = [
  { title: "Name a film you love", text: "Start with any movie you already enjoy." },
  { title: "Get similar films", text: "Discover finds movies with similar content." },
  { title: "Save what looks good", text: "Build a watchlist for your next movie night." },
];

function Home({
  searchedTitle,
  recommendations,
  loading,
  error,
  watchlist,
  onSearch,
  onToggleWatchlist,
}: HomeProps) {
  // What is typed in the search box. Starts as the last search, so it isn't lost.
  const [query, setQuery] = useState(searchedTitle);

  function handleQuickPick(title: string) {
    setQuery(title);
    onSearch(title);
  }

  const hasSearched = searchedTitle !== "";
  const noResults = hasSearched && !loading && !error && recommendations.length === 0;

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden pb-16 pt-14 md:pb-24 md:pt-24">
        {/* Light beam from the Discover logo */}
        <div
          aria-hidden="true"
          className="absolute right-0 top-16 hidden h-72 w-[42%] bg-yellow-200/70 [clip-path:polygon(0_44%,100%_0,100%_100%,0_56%)] lg:block"
        />

        <div className="relative mx-auto max-w-6xl px-5 md:px-8">
          <h1 className="max-w-2xl font-display text-5xl font-bold leading-[1.02] tracking-tight md:text-7xl">
            Find your next favourite film.
          </h1>

          <p className="mt-5 max-w-xl text-lg text-neutral-600">
            Discover movies based on the films you already love.
          </p>

          <div className="mt-10 max-w-2xl">
            <SearchBar
              value={query}
              onChange={setQuery}
              onSearch={onSearch}
              loading={loading}
            />

            <div className="mt-4 flex flex-wrap items-center gap-2 text-sm">
              <span className="text-neutral-500">Try:</span>
              {quickPicks.map((title) => (
                <button
                  key={title}
                  type="button"
                  onClick={() => handleQuickPick(title)}
                  className="rounded-full border border-yellow-200 bg-white px-3 py-1.5 transition hover:border-yellow-500 hover:bg-yellow-50"
                >
                  {title}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-5 pb-20 md:px-8">
        {/* Loading */}
        {loading && (
          <section aria-busy="true">
            <p role="status" className="mb-6 text-neutral-500">
              Finding movies like “{searchedTitle}”...
            </p>
            <MovieGridSkeleton />
          </section>
        )}

        {/* Error */}
        {error && <ErrorMessage message={error} onRetry={() => onSearch(searchedTitle)} />}

        {/* Results */}
        {recommendations.length > 0 && (
          <section>
            <div className="mb-8 flex flex-wrap items-end justify-between gap-2">
              <div>
                <p className="text-sm font-medium uppercase tracking-wider text-neutral-500">
                  Because you searched for
                </p>
                <h2 className="font-display text-3xl font-bold md:text-4xl">{searchedTitle}</h2>
              </div>
              <p className="text-neutral-500">{recommendations.length} films you might love</p>
            </div>

            <MovieGrid
              movies={recommendations}
              watchlist={watchlist}
              onToggleWatchlist={onToggleWatchlist}
            />
          </section>
        )}

        {/* Search worked but nothing came back */}
        {noResults && (
          <EmptyState
            title="No recommendations yet"
            message={`We found nothing similar to “${searchedTitle}”. Try another film.`}
          />
        )}

        {/* Before the first search */}
        {!hasSearched && (
          <section>
            <h2 className="font-display text-3xl font-bold">How Discover works</h2>

            <ol className="mt-8 grid gap-6 md:grid-cols-3">
              {steps.map((step, index) => (
                <li key={step.title} className="border-t-2 border-yellow-500 pt-4">
                  <p className="font-display text-3xl font-bold text-yellow-600">{index + 1}</p>
                  <h3 className="mt-2 text-lg font-semibold">{step.title}</h3>
                  <p className="mt-1 text-neutral-600">{step.text}</p>
                </li>
              ))}
            </ol>
          </section>
        )}
      </div>
    </>
  );
}

export default Home;
