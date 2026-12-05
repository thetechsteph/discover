export interface Movie {
    id: number;
    title: string;
    tags: string;

    // Optional details. The backend doesn't send these yet.
    // When TMDB is added, fill them in and the cards will show them automatically.
    posterUrl?: string;
    overview?: string;
    releaseDate?: string; // e.g. "2010-07-16"
    rating?: number; // e.g. 8.4
    genres?: string[];
}

export interface RecommendationResponse{
    recommendations: Movie[];
}
