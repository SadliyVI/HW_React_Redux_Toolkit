import type { MovieSearchResult } from '../types/movie';

const FAVORITES_KEY = 'favorite_movies';

export const loadFavoritesFromStorage = (): MovieSearchResult[] => {
    try {
        const data = localStorage.getItem(FAVORITES_KEY);

        if (!data) {
            return [];
        }

        return JSON.parse(data) as MovieSearchResult[];
    } catch {
        return [];
    }
};

export const saveFavoritesToStorage = (favorites: MovieSearchResult[]) => {
    try {
        localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
    } catch {
        // ignore write errors
    }
};