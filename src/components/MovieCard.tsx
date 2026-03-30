import { Link } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../app/hooks';
import type { MovieSearchResult } from '../types/movie';
import { FALLBACK_POSTER } from '../utils/constants';
import { toggleFavorite } from '../features/favorites/favoritesSlice';
import { selectIsFavorite } from '../features/movies/selectors';

type MovieCardProps = {
    movie: MovieSearchResult;
}

const MovieCard = ({ movie }: MovieCardProps) => {
    const dispatch = useAppDispatch();
    const isFavorite = useAppSelector(selectIsFavorite(movie.imdbID));

    const handleToggleFavorite = () => {
        dispatch(toggleFavorite(movie));
    };

    return (
        <article className="movie-card">
            <Link to={`/movie/${movie.imdbID}`} className="movie-card__link">
                <img
                    src={movie.Poster !== 'N/A' ? movie.Poster : FALLBACK_POSTER}
                    alt={movie.Title}
                    className="movie-card__poster"
                />
            </Link>

            <div className="movie-card__content">
                <Link to={`/movie/${movie.imdbID}`} className="movie-card__title">
                    {movie.Title}
                </Link>

                <p className="movie-card__meta">Год: {movie.Year}</p>
                <p className="movie-card__meta">Тип: {movie.Type}</p>

                <button className="button" onClick={handleToggleFavorite}>
                    {isFavorite ? 'Удалить из избранного' : 'В избранное'}
                </button>
            </div>
        </article>
    );
};

export default MovieCard;