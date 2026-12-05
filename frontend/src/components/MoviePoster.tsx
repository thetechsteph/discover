interface MoviePosterProps {
  title: string;
  posterUrl?: string;
}

// Shows the real poster when we have one, and a placeholder until then.
function MoviePoster({ title, posterUrl }: MoviePosterProps) {
  if (posterUrl) {
    return (
      <img
        src={posterUrl}
        alt={`${title} poster`}
        loading="lazy"
        className="aspect-[2/3] w-full object-cover"
      />
    );
  }

  return (
    <div
      role="img"
      aria-label={`Poster for ${title} coming soon`}
      className="flex aspect-[2/3] w-full flex-col items-center justify-center gap-3 bg-yellow-100 text-yellow-700"
    >
      <svg
        viewBox="0 0 24 24"
        className="h-8 w-8"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="3" y="4" width="18" height="16" rx="2" />
        <path d="M7 4v16M17 4v16M3 9h4M3 15h4M17 9h4M17 15h4" />
      </svg>
      <span className="font-display text-4xl font-bold">{title.charAt(0)}</span>
    </div>
  );
}

export default MoviePoster;
