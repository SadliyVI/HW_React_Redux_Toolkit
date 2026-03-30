import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../app/hooks';
import Loader from '../components/Loader';
import ErrorMessage from '../components/ErrorMessage';
import {
    selectDetailsError,
    selectDetailsLoading,
    selectIsFavorite,
    selectSelectedMovie,
} from '../features/movies/selectors';
import { clearSelectedMovie, fetchMovieDetails } from '../features/movies/moviesSlice';
import { toggleFavorite } from '../features/favorites/favoritesSlice';
import { FALLBACK_POSTER } from '../utils/constants';

const MovieDetailsPage = () => {
    const { id = '' } = useParams();
    const dispatch = useAppDispatch();

    const movie = useAppSelector(selectSelectedMovie);
    const loading = useAppSelector(selectDetailsLoading);
    const error = useAppSelector(selectDetailsError);
    const isFavorite = useAppSelector(selectIsFavorite(id));

    useEffect(() => {
        if (id) {
            void dispatch(fetchMovieDetails(id));
        }

        return () => {
            dispatch(clearSelectedMovie());
        };
    }, [dispatch, id]);

    const handleToggleFavorite = () => {
        if (!movie) return;

        dispatch(
            toggleFavorite({
                imdbID: movie.imdbID,
                Title: movie.Title,
                Year: movie.Year,
                Type: movie.Type,
                Poster: movie.Poster,
            })
        );
    };

    if (loading) return <Loader />;
    if (error) return <ErrorMessage message={error} />;
    if (!movie) return <p className="empty-message">Фильм не найден</p>;

    return (
        <section className="movie-details">
            <Link to="/" className="back-link">
                ← Назад к поиску
            </Link>

            <div className="movie-details__layout">
                <img
                    src={movie.Poster !== 'N/A' ? movie.Poster : FALLBACK_POSTER}
                    alt={movie.Title}
                    className="movie-details__poster"
                />

                <div className="movie-details__content">
                    <h1>{movie.Title}</h1>
                    <p><strong>Год:</strong> {movie.Year}</p>
                    <p><strong>Жанр:</strong> {movie.Genre}</p>
                    <p><strong>Продолжительность:</strong> {movie.Runtime}</p>
                    <p><strong>Режиссер:</strong> {movie.Director}</p>
                    <p><strong>Актеры:</strong> {movie.Actors}</p>
                    <p><strong>Рейтинг IMDb:</strong> {movie.imdbRating}</p>
                    <p><strong>Сюжет:</strong> {movie.Plot}</p>
                    <p><strong>Награды:</strong> {movie.Awards}</p>

                    <button className="button" onClick={handleToggleFavorite}>
                        {isFavorite ? 'Удалить из избранного' : 'Добавить в избранное'}
                    </button>
                </div>
            </div>
        </section>
    );
};

export default MovieDetailsPage;