import { useEffect, useState } from "react";
import NavBar from "./components/NavBar";
import MovieDetail from "./components/MovieDetail";
import Home from "./pages/Home";
import Explore from "./pages/Explore";
import Watchlist from "./pages/Watchlist";
import { getRecommendations } from "./services/api";
import { loadWatchlist, saveWatchlist } from "./services/watchlist";
import type { Movie } from "./types/movie";
import type { Page } from "./types/page";

function App() {
  const [page, setPage] = useState<Page>("home");

  // Search state lives here so Home and the movie pop-up can share it
  const [searchedTitle, setSearchedTitle] = useState("");
  const [recommendations, setRecommendations] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [watchlist, setWatchlist] = useState<Movie[]>(loadWatchlist);
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);
  const [sourceMovie, setSourceMovie] = useState<Movie | null>(null);
  const [toast, setToast] = useState("");

  // Save the watchlist in the browser whenever it changes
  useEffect(() => {
    saveWatchlist(watchlist);
  }, [watchlist]);

  // Hide the little message after a moment
  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(""), 1800);
    return () => clearTimeout(timer);
  }, [toast]);

  function handleNavigate(newPage: Page) {
    setPage(newPage);
    window.scrollTo(0, 0);
  }

  function handleSearchClick() {
    handleNavigate("home");
    setTimeout(() => document.getElementById("search-input")?.focus(), 50);
  }

  async function handleSearch(title: string) {
    setSelectedMovie(null);
    setPage("home");
    setSearchedTitle(title);
    setLoading(true);
    setError("");
    setRecommendations([]);
    setSourceMovie(null)

    try {
      const data = await getRecommendations(title);
      setSourceMovie(data.sourceMovie);
      setRecommendations(data.recommendations);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  }

  // Movies are matched by title, so the same film is never saved twice
  function handleToggleWatchlist(movie: Movie) {
    const isSaved = watchlist.some((saved) => saved.title === movie.title);

    if (isSaved) {
      setWatchlist(watchlist.filter((saved) => saved.title !== movie.title));
      setToast("Removed from watchlist");
    } else {
      setWatchlist([...watchlist, movie]);
      setToast("Added to watchlist");
    }
  }

  return (
    <div className="flex min-h-screen flex-col bg-paper font-sans text-ink">
      <NavBar page={page} onNavigate={handleNavigate} onSearchClick={handleSearchClick} />

      <main className="flex-1">
        {page === "home" && (
          <Home
            searchedTitle={searchedTitle}
            sourceMovie={sourceMovie}
            recommendations={recommendations}
            loading={loading}
            error={error}
            watchlist={watchlist}
            onSearch={handleSearch}
            onToggleWatchlist={handleToggleWatchlist}
            onOpenMovie={setSelectedMovie}
          />
        )}

        {page === "explore" && (
          <Explore
            watchlist={watchlist}
            onToggleWatchlist={handleToggleWatchlist}
            onOpenMovie={setSelectedMovie}
          />
        )}

        {page === "watchlist" && (
          <Watchlist
            watchlist={watchlist}
            onToggleWatchlist={handleToggleWatchlist}
            onOpenMovie={setSelectedMovie}
            onFindMovies={() => handleNavigate("home")}
          />
        )}
      </main>

      <footer className="border-t border-line py-8 text-sm text-muted">
        <div className="mx-auto flex max-w-[1200px] flex-wrap justify-between gap-4 px-5 md:px-10">
          <span>Discover · Fade out.</span>
          <span>Poster artwork and ratings are placeholders until TMDB is connected.</span>
        </div>
      </footer>

      {selectedMovie && (
        <MovieDetail
          movie={selectedMovie}
          saved={watchlist.some((saved) => saved.title === selectedMovie.title)}
          onToggleSave={handleToggleWatchlist}
          onFindSimilar={handleSearch}
          onClose={() => setSelectedMovie(null)}
        />
      )}

      {toast && (
        <div
          role="status"
          className="fixed bottom-7 left-1/2 z-[60] -translate-x-1/2 rounded-sm bg-ink px-5 py-3 text-sm text-paper"
        >
          {toast}
        </div>
      )}
    </div>
  );
}

export default App;
