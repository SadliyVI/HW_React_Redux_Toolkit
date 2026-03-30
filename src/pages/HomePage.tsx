import { useAppDispatch, useAppSelector } from '../app/hooks';
import SearchBar from '../components/SearchBar';
import MovieGrid from '../components/MovieGrid';
import SkeletonCard from '../components/SkeletonCard';
import ErrorMessage from '../components/ErrorMessage';
import Pagination from '../components/Pagination';
import {
    selectCurrentPage,
    selectSearchError,
    selectSearchLoading,
    selectSearchQuery,
    selectSearchResults,
    selectTotalResults,
} from '../features/movies/selectors';
import { searchMovies } from '../features/movies/moviesSlice';

const HomePage = () => {
    const dispatch = useAppDispatch();
    const movies = useAppSelector(selectSearchResults);
    const loading = useAppSelector(selectSearchLoading);
    const error = useAppSelector(selectSearchError);
    const query = useAppSelector(selectSearchQuery);
    const totalResults = useAppSelector(selectTotalResults);
    const currentPage = useAppSelector(selectCurrentPage);

    const handleSearch = (value: string) => {
        void dispatch(searchMovies({ query: value, page: 1 }));
    };

    const handlePageChange = (page: number) => {
        if (!query) return;

        void dispatch(searchMovies({ query, page }));
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <section>
            <SearchBar initialValue={query} onSearch={handleSearch} />

            {loading && (
                <div className="movie-grid">
                    {Array.from({ length: 6 }).map((_, index) => (
                        <SkeletonCard key={index} />
                    ))}
                </div>
            )}

            {!loading && error && <ErrorMessage message={error} />}

            {!loading && !error && movies.length > 0 && (
                <>
                    <p className="result-count">
                        Найдено: {totalResults} | Страница: {currentPage}
                    </p>
                    <MovieGrid movies={movies} />
                    <Pagination
                        currentPage={currentPage}
                        totalItems={totalResults}
                        itemsPerPage={10}
                        onPageChange={handlePageChange}
                    />
                </>
            )}

            {!loading && !error && query && movies.length === 0 && (
                <p className="empty-message">Фильмы не найдены</p>
            )}
        </section>
    );
};

export default HomePage;