import type { MovieSearchResult } from '../types/movie';
import MovieCard from './MovieCard';

type MovieGridProps = {
    movies: MovieSearchResult[];
}

const MovieGrid = ({ movies }: MovieGridProps) => {
    return (
        <div className="movie-grid">
            {movies.map((movie) => (
                <MovieCard key={movie.imdbID} movie={movie} />
            ))}
        </div>
    );
};

export default MovieGrid;