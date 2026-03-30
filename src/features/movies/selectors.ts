import type { RootState } from '../../app/store';

export const selectSearchResults = (state: RootState) => state.movies.searchResults;
export const selectSearchLoading = (state: RootState) => state.movies.searchLoading;
export const selectSearchError = (state: RootState) => state.movies.searchError;
export const selectSearchQuery = (state: RootState) => state.movies.searchQuery;
export const selectTotalResults = (state: RootState) => state.movies.totalResults;
export const selectCurrentPage = (state: RootState) => state.movies.currentPage;

export const selectSelectedMovie = (state: RootState) => state.movies.selectedMovie;
export const selectDetailsLoading = (state: RootState) => state.movies.detailsLoading;
export const selectDetailsError = (state: RootState) => state.movies.detailsError;

export const selectFavorites = (state: RootState) => state.favorites.items;
export const selectIsFavorite =
    (id: string) =>
        (state: RootState): boolean =>
            state.favorites.items.some((movie) => movie.imdbID === id);