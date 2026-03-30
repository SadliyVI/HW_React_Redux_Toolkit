import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { MovieSearchResult } from '../../types/movie';
import { loadFavoritesFromStorage } from '../../utils/localStorage';

type FavoritesState = {
    items: MovieSearchResult[];
}

const initialState: FavoritesState = {
    items: loadFavoritesFromStorage(),
};

const favoritesSlice = createSlice({
    name: 'favorites',
    initialState,
    reducers: {
        toggleFavorite: (state, action: PayloadAction<MovieSearchResult>) => {
            const exists = state.items.some(
                (movie) => movie.imdbID === action.payload.imdbID
            );

            if (exists) {
                state.items = state.items.filter(
                    (movie) => movie.imdbID !== action.payload.imdbID
                );
            } else {
                state.items.push(action.payload);
            }
        },
        removeFavorite: (state, action: PayloadAction<string>) => {
            state.items = state.items.filter((movie) => movie.imdbID !== action.payload);
        },
    },
});

export const { toggleFavorite, removeFavorite } = favoritesSlice.actions;
export default favoritesSlice.reducer;