const SkeletonCard = () => {
    return (
        <div className="movie-card skeleton">
            <div className="skeleton-poster" />
            <div className="movie-card__content">
                <div className="skeleton-line skeleton-line--title" />
                <div className="skeleton-line" />
                <div className="skeleton-line skeleton-line--short" />
            </div>
        </div>
    );
};

export default SkeletonCard;