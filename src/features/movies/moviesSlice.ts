import { createAsyncThunk, createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { MovieDetails, MovieSearchResult } from '../../types/movie';
import { getMovieDetailsApi, searchMoviesApi } from '../../api/omdbApi';

type MoviesState = {
    searchQuery: string;
    searchResults: MovieSearchResult[];
    totalResults: number;
    currentPage: number;
    searchLoading: boolean;
    searchError: string | null;

    selectedMovie: MovieDetails | null;
    detailsLoading: boolean;
    detailsError: string | null;
}

const initialState: MoviesState = {
    searchQuery: '',
    searchResults: [],
    totalResults: 0,
    currentPage: 1,
    searchLoading: false,
    searchError: null,
    selectedMovie: null,
    detailsLoading: false,
    detailsError: null,
};

export const searchMovies = createAsyncThunk<
    { movies: MovieSearchResult[]; totalResults: number; query: string; page: number },
    { query: string; page?: number },
    { rejectValue: string }
>('movies/searchMovies', async ({ query, page = 1 }, { rejectWithValue }) => {
    try {
        const data = await searchMoviesApi(query, page);

        return {
            movies: data.Search,
            totalResults: Number(data.totalResults),
            query,
            page,
        };
    } catch (error) {
        return rejectWithValue(
            error instanceof Error ? error.message : 'Ошибка поиска'
        );
    }
});

export const fetchMovieDetails = createAsyncThunk<
    MovieDetails,
    string,
    { rejectValue: string }
>('movies/fetchMovieDetails', async (id, { rejectWithValue }) => {
    try {
        return await getMovieDetailsApi(id);
    } catch (error) {
        return rejectWithValue(
            error instanceof Error ? error.message : 'Ошибка загрузки деталей'
        );
    }
});

const moviesSlice = createSlice({
    name: 'movies',
    initialState,
    reducers: {
        clearSearchResults: (state) => {
            state.searchResults = [];
            state.totalResults = 0;
            state.currentPage = 1;
            state.searchError = null;
        },
        clearSelectedMovie: (state) => {
            state.selectedMovie = null;
            state.detailsError = null;
        },
        setCurrentPage: (state, action: PayloadAction<number>) => {
            state.currentPage = action.payload;
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(searchMovies.pending, (state) => {
                state.searchLoading = true;
                state.searchError = null;
            })
            .addCase(searchMovies.fulfilled, (state, action) => {
                state.searchLoading = false;
                state.searchResults = action.payload.movies;
                state.totalResults = action.payload.totalResults;
                state.searchQuery = action.payload.query;
                state.currentPage = action.payload.page;
            })
            .addCase(searchMovies.rejected, (state, action) => {
                state.searchLoading = false;
                state.searchResults = [];
                state.totalResults = 0;
                state.searchError = action.payload ?? 'Не удалось выполнить поиск';
            })
            .addCase(fetchMovieDetails.pending, (state) => {
                state.detailsLoading = true;
                state.detailsError = null;
                state.selectedMovie = null;
            })
            .addCase(fetchMovieDetails.fulfilled, (state, action) => {
                state.detailsLoading = false;
                state.selectedMovie = action.payload;
            })
            .addCase(fetchMovieDetails.rejected, (state, action) => {
                state.detailsLoading = false;
                state.detailsError = action.payload ?? 'Не удалось загрузить фильм';
            });
    },
});

export const { clearSearchResults, clearSelectedMovie, setCurrentPage } =
    moviesSlice.actions;

export default moviesSlice.reducer;