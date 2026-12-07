export interface Movie {
    id: number;
    title: string;
    tags: string;
    tmdbId?: number;
    posterUrl?: string | null;
    overview?: string | null;
    releaseDate?: string | null ; 
    rating?: number |null; // e.g. 8.4
    genres?: string[];
}

export interface RecommendationResponse {
  sourceMovie: Movie;
  recommendations: Movie[];
}
