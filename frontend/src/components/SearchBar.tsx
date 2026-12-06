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
    <form onSubmit={handleSubmit} role="search" className="flex flex-col gap-3 sm:flex-row">
      <label className="flex h-[60px] flex-1 items-center gap-3 rounded-sm border border-line bg-card px-5 shadow-[0_1px_2px_rgba(43,38,32,0.06)] focus-within:border-ink">
        <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0 text-muted" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
          <circle cx="11" cy="11" r="7" />
          <path d="M20 20l-3.5-3.5" />
        </svg>
        <input
          id="search-input"
          type="text"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder="Search for a movie you love…"
          aria-label="Search for a movie you love"
          className="min-w-0 flex-1 bg-transparent font-display text-xl font-medium outline-none placeholder:text-muted"
        />
      </label>

      <button
        type="submit"
        disabled={loading}
        className="h-[60px] rounded-sm bg-amber px-8 font-display text-[17px] font-bold uppercase tracking-[0.06em] text-ink transition hover:brightness-95 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {loading ? "Searching…" : "Discover"}
      </button>
    </form>
  );
}

export default SearchBar;
