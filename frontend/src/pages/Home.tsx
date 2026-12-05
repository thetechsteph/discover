import { useState } from "react";
import NavBar from "../components/NavBar";
import SearchBar from "../components/SearchBar";
import MovieCard from "../components/MovieCard";
import { getRecommendations } from "../services/api";
import type { Movie } from "../types/movie";

function Home() {
  const [recommendations, setRecommendations] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSearch(title: string) {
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

  return (
    <div className="min-h-screen bg-[#FFFEF7] text-neutral-900">
      <NavBar />

      <main className="px-8 md:px-16 py-28">
        <SearchBar onSearch={handleSearch} />

        {loading && (
          <p className="text-center mt-12 text-neutral-500">
            Finding movies for you...
          </p>
        )}

        {error && (
          <p className="text-center mt-12 text-red-600">{error}</p>
        )}

        {recommendations.length > 0 && (
          <section className="max-w-5xl mx-auto mt-20">
            <h2 className="text-2xl font-bold mb-8">
              Movies you might love
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {recommendations.map((movie) => (
                <MovieCard key={movie.id} movie={movie} />
              ))}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}

export default Home;