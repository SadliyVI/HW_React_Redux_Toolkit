type PaginationProps = {
    currentPage: number;
    totalItems: number;
    itemsPerPage: number;
    onPageChange: (page: number) => void;
}

const MAX_VISIBLE_PAGES = 5;

const Pagination = ({
    currentPage,
    totalItems,
    itemsPerPage,
    onPageChange,
}: PaginationProps) => {
    const totalPages = Math.ceil(totalItems / itemsPerPage);

    if (totalPages <= 1) {
        return null;
    }

    const getVisiblePages = (): number[] => {
        if (totalPages <= MAX_VISIBLE_PAGES) {
            return Array.from({ length: totalPages }, (_, index) => index + 1);
        }

        let startPage = Math.max(1, currentPage - Math.floor(MAX_VISIBLE_PAGES / 2));
        let endPage = startPage + MAX_VISIBLE_PAGES - 1;

        if (endPage > totalPages) {
            endPage = totalPages;
            startPage = endPage - MAX_VISIBLE_PAGES + 1;
        }

        return Array.from(
            { length: endPage - startPage + 1 },
            (_, index) => startPage + index
        );
    };

    const visiblePages = getVisiblePages();
    const showLeftEllipsis = visiblePages[0] > 2;
    const showRightEllipsis = visiblePages[visiblePages.length - 1] < totalPages - 1;

    return (
        <div className="pagination">
            <button
                className="button pagination__button"
                onClick={() => { onPageChange(1); }}
                disabled={currentPage === 1}
            >
                Первая
            </button>

            <button
                className="button pagination__button"
                onClick={() => { onPageChange(currentPage - 1); }}
                disabled={currentPage === 1}
            >
                Назад
            </button>

            <div className="pagination__pages">
                {visiblePages[0] > 1 && (
                    <button
                        className={`pagination__page ${currentPage === 1 ? 'active' : ''}`}
                        onClick={() => { onPageChange(1); }}
                    >
                        1
                    </button>
                )}

                {showLeftEllipsis && <span className="pagination__ellipsis">...</span>}

                {visiblePages.map((page) => (
                    <button
                        key={page}
                        className={`pagination__page ${page === currentPage ? 'active' : ''}`}
                        onClick={() => { onPageChange(page); }}
                    >
                        {page}
                    </button>
                ))}

                {showRightEllipsis && <span className="pagination__ellipsis">...</span>}

                {visiblePages[visiblePages.length - 1] < totalPages && (
                    <button
                        className={`pagination__page ${currentPage === totalPages ? 'active' : ''}`}
                        onClick={() => { onPageChange(totalPages); }}
                    >
                        {totalPages}
                    </button>
                )}
            </div>

            <button
                className="button pagination__button"
                onClick={() => { onPageChange(currentPage + 1); }}
                disabled={currentPage === totalPages}
            >
                Вперед
            </button>

            <button
                className="button pagination__button"
                onClick={() => { onPageChange(totalPages); }}
                disabled={currentPage === totalPages}
            >
                Последняя
            </button>
        </div>
    );
};

export default Pagination;