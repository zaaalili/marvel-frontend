import "./pagination.css";

const Pagination = ({ data, page, setPage }) => {
  const totalPages = Math.ceil(data.count / 100);

  const getVisiblePages = () => {
    const tab = [];
    const maxVisible = 15;

    let start = Math.max(1, page - 7);
    let end = Math.min(totalPages, start + maxVisible - 1);

    if (end - start < maxVisible - 1) {
      start = Math.max(1, end - maxVisible + 1);
    }

    for (let i = start; i <= end; i++) {
      tab.push(i);
    }
    return tab;
  };

  if (totalPages <= 1) return null;

  return (
    <div className="pagination-section">
      <div className="pagination-bar">
        <button
          className="page-btn text-btn"
          disabled={page === 1}
          onClick={() => setPage(1)}
        >
          {"<< First"}
        </button>

        <button
          className="page-btn"
          disabled={page <= 1}
          onClick={() => setPage(page - 1)}
        >
          {"<"}
        </button>

        {getVisiblePages(data.count).map((pageNumber, index) => {
          return (
            <button
              key={index}
              className={`page-btn ${pageNumber === page ? "active" : ""}`}
              onClick={() => setPage(pageNumber)}
            >
              {pageNumber}
            </button>
          );
        })}

        <button
          className="page-btn"
          disabled={page >= totalPages}
          onClick={() => setPage(page + 1)}
        >
          {">"}
        </button>

        <button
          className="page-btn text-btn"
          disabled={page === totalPages}
          onClick={() => setPage(totalPages)}
        >
          {"Last >>"}
        </button>
      </div>
    </div>
  );
};

export default Pagination;
