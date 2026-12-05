import { useState } from "react";

interface SearchBarProps {
  onSearch: (title: string) => void;
}

function SearchBar({ onSearch }: SearchBarProps) {
  const [title, setTitle] = useState("");

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (title.trim()) {
      onSearch(title.trim());
    }
  }

  return (
    <section className="max-w-3xl mx-auto text-center">
      <h1 className="text-4xl md:text-6xl font-bold tracking-tight leading-tight">
        Find your next favourite film.
      </h1>

      <p className="mt-5 text-neutral-500 text-lg">
        Discover movies based on the films you already love.
      </p>

      <form
        onSubmit={handleSubmit}
        className="flex flex-col sm:flex-row gap-3 mt-10"
      >
        <input
          type="text"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          placeholder="Search for a movie you love..."
          className="flex-1 px-5 py-4 rounded-lg border border-yellow-200 bg-white outline-none focus:border-yellow-500 focus:ring-2 focus:ring-yellow-100"
        />

        <button
          type="submit"
          className="px-8 py-4 bg-yellow-500 text-neutral-950 font-semibold rounded-lg hover:bg-yellow-600 transition"
        >
          Discover
        </button>
      </form>
    </section>
  );
}

export default SearchBar;