interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  onSearch: (title: string) => void;
  loading?: boolean;
}

function SearchBar({ value, onChange, onSearch, loading = false }: SearchBarProps) {
  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (value.trim()) {
      onSearch(value.trim());
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3 sm:flex-row">
      <input
        type="text"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Search for a movie you love..."
        aria-label="Search for a movie you love"
        className="flex-1 rounded-lg border border-yellow-200 bg-white px-5 py-4 text-lg outline-none placeholder:text-neutral-500 focus:border-yellow-500 focus:ring-2 focus:ring-yellow-100"
      />

      <button
        type="submit"
        disabled={loading}
        className="rounded-lg bg-yellow-500 px-8 py-4 text-lg font-semibold text-neutral-950 transition hover:bg-yellow-600 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {loading ? "Searching..." : "Discover"}
      </button>
    </form>
  );
}

export default SearchBar;
