import type { RecommendationResponse } from "../types/movie";

const API_URL = "http://127.0.0.1:8000";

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