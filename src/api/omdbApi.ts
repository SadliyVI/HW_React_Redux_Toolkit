import type { MovieDetails, SearchResponse } from '../types/movie';
import { OMDB_BASE_URL } from '../utils/constants';

const API_KEY = import.meta.env.VITE_OMDB_API_KEY as string | undefined;

const mapApiError = (message?: string): string => {
    switch (message) {
        case 'Movie not found!':
            return 'Фильмы не найдены';
        case 'Too many results.':
            return 'Слишком много результатов. Уточните название фильма.';
        case 'Invalid API key!':
            return 'Неверный API-ключ';
        case 'Request limit reached!':
            return 'Превышен лимит запросов к API';
        default:
            return message ?? 'Произошла ошибка при запросе к API';
    }
};

const getErrorMessage = (error: unknown): string => {
    if (error instanceof Error) return error.message;
    return 'Произошла неизвестная ошибка';
};

export const searchMoviesApi = async (
    query: string,
    page = 1
): Promise<SearchResponse> => {
    try {
        if (!API_KEY) {
            throw new Error('API-ключ не найден');
        }

        const response = await fetch(
            `${OMDB_BASE_URL}?apikey=${encodeURIComponent(API_KEY)}&s=${encodeURIComponent(
                query.trim()
            )}&page=${String(page)}`
        );

        if (!response.ok) {
            throw new Error('Ошибка сети при поиске фильмов');
        }

        const data = (await response.json()) as SearchResponse;

        if (data.Response === 'False') {
            throw new Error(mapApiError(data.Error));
        }

        return data;
    } catch (error) {
        throw new Error(getErrorMessage(error));
    }
};

export const getMovieDetailsApi = async (id: string): Promise<MovieDetails> => {
    try {
        if (!API_KEY) {
            throw new Error('API-ключ не найден');
        }

        const response = await fetch(
            `${OMDB_BASE_URL}?apikey=${encodeURIComponent(API_KEY)}&i=${encodeURIComponent(id)}`
        );

        if (!response.ok) {
            throw new Error('Ошибка сети при загрузке деталей фильма');
        }

        const data = (await response.json()) as MovieDetails;

        if (data.Response === 'False') {
            throw new Error(mapApiError(data.Error));
        }

        return data;
    } catch (error) {
        throw new Error(getErrorMessage(error));
    }
};