import { useEffect, useMemo, useState } from 'react';
import { useAppSelector } from '../app/hooks';
import MovieGrid from '../components/MovieGrid';
import Pagination from '../components/Pagination';
import { selectFavorites } from '../features/movies/selectors';

const ITEMS_PER_PAGE = 10;

const FavoritesPage = () => {
    const favorites = useAppSelector(selectFavorites);
    const [currentPage, setCurrentPage] = useState(1);

    const totalPages = Math.ceil(favorites.length / ITEMS_PER_PAGE);

    useEffect(() => {
        if (currentPage > totalPages && totalPages > 0) {
            setCurrentPage(totalPages);
        }

        if (favorites.length === 0) {
            setCurrentPage(1);
        }
    }, [currentPage, favorites.length, totalPages]);

    const paginatedFavorites = useMemo(() => {
        const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
        const endIndex = startIndex + ITEMS_PER_PAGE;

        return favorites.slice(startIndex, endIndex);
    }, [favorites, currentPage]);

    return (
        <section>
            <h1 className="page-title">Избранные фильмы</h1>

            {favorites.length > 0 ? (
                <>
                    <MovieGrid movies={paginatedFavorites} />
                    <Pagination
                        currentPage={currentPage}
                        totalItems={favorites.length}
                        itemsPerPage={ITEMS_PER_PAGE}
                        onPageChange={setCurrentPage}
                    />
                </>
            ) : (
                <p className="empty-message">Список избранного пуст</p>
            )}
        </section>
    );
};

export default FavoritesPage;