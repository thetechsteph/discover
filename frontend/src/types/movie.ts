export interface Movie {
    id: number;
    title: string;
    tags: string;
}

export interface RecommendationResponse{
    recommendations: Movie[];
}