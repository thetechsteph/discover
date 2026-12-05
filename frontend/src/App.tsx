import { useEffect, useState } from "react";
import NavBar from "./components/NavBar";
import Home from "./pages/Home";
import Explore from "./pages/Explore";
import Watchlist from "./pages/Watchlist";
import { getRecommendations } from "./services/api";
import { loadWatchlist, saveWatchlist } from "./services/watchlist";
import type { Movie } from "./types/movie";
import type { Page } from "./types/page";

function App() {
  const [page, setPage] = useState<Page>("home");

  // Search state lives here so Home and Explore can share it
  const [searchedTitle, setSearchedTitle] = useState("");
  const [recommendations, setRecommendations] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [watchlist, setWatchlist] = useState<Movie[]>(loadWatchlist);

  // Save the watchlist in the browser whenever it changes
  useEffect(() => {
    saveWatchlist(watchlist);
  }, [watchlist]);

  function handleNavigate(newPage: Page) {
    setPage(newPage);
    window.scrollTo(0, 0);
  }

  async function handleSearch(title: string) {
    handleNavigate("home");
    setSearchedTitle(title);
    setLoading(true);
    setError("");
    setRecommendations([]);

    try {
      const data = await getRecommendations(title);
      setRecommendations(data.recommendations);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  }

  function handleToggleWatchlist(movie: Movie) {
    const isSaved = watchlist.some((saved) => saved.id === movie.id);

    if (isSaved) {
      setWatchlist(watchlist.filter((saved) => saved.id !== movie.id));
    } else {
      setWatchlist([...watchlist, movie]);
    }
  }

  return (
    <div className="flex min-h-screen flex-col bg-cream font-sans text-neutral-900">
      <NavBar page={page} onNavigate={handleNavigate} watchlistCount={watchlist.length} />

      <main className="flex-1">
        {page === "home" && (
          <Home
            searchedTitle={searchedTitle}
            recommendations={recommendations}
            loading={loading}
            error={error}
            watchlist={watchlist}
            onSearch={handleSearch}
            onToggleWatchlist={handleToggleWatchlist}
          />
        )}

        {page === "explore" && <Explore onSearch={handleSearch} />}

        {page === "watchlist" && (
          <Watchlist
            watchlist={watchlist}
            onToggleWatchlist={handleToggleWatchlist}
            onFindMovies={() => handleNavigate("home")}
          />
        )}
      </main>

      <footer className="border-t border-neutral-200 py-6 text-sm text-neutral-500">
        <div className="mx-auto max-w-6xl px-5 md:px-8">Discover · Movie recommendations based on films you love.</div>
      </footer>
    </div>
  );
}

export default App;
