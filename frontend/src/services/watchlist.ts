import type { Movie } from "../types/movie";

const STORAGE_KEY = "discover-watchlist";

// The watchlist is saved in the browser (localStorage), so it survives a refresh.
export function loadWatchlist(): Movie[] {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
}

export function saveWatchlist(movies: Movie[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(movies));
  } catch {
    // Storage can be full or blocked. The watchlist still works until refresh.
  }
}
