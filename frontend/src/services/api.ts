import type { Movie, RecommendationResponse } from "../types/movie";


const API_URL = "https://discover-api-cx3o.onrender.com";

export async function getRecommendations(
    movieTitle: string
): Promise<RecommendationResponse>{
    const response = await fetch(
        `${API_URL}/recommend/${encodeURIComponent(movieTitle)}` 
    );

    if (!response.ok){
        throw new Error("Movie not found. Try another title.")
    }

    return response.json();
}

export async function getExploreMovies(page = 1) {
    const response = await fetch(
        `${API_URL}/explore?page=${page}`
    );

    if (!response.ok) {
        throw new Error("Unable to load movies.");
    }

    return response.json() as Promise<{ movies: Movie[] }>;
}