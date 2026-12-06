import PosterArt from "./PosterArt";


interface MoviePosterProps {
  title: string;
  posterUrl?: string | null;
  year?: string;
}

function MoviePoster({ title, posterUrl, year }: MoviePosterProps) {
  if (posterUrl) {
    return (
      <img
        src={posterUrl}
        alt={`${title} poster`}
        loading="lazy"
        className="block aspect-[2/3] w-full object-cover"
      />
    );
  }

  return <PosterArt title={title} year={year} />;
}

export default MoviePoster;