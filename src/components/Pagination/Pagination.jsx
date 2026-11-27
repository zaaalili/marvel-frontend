import "./pagination.css";

const Pagination = ({ data, page, setPage }) => {
  const totalPages = Math.ceil(data.count / 100);

  const pagination = (count) => {
    const tab = [];
    const numberOfPages = Math.ceil(count / 100);
    for (let i = 1; i <= numberOfPages; i++) {
      //   console.log(i); // 15 pages
      tab.push(i);
    }
    return tab;
  };

  return (
    <div className="pagination-section">
      <div className="container">
        <div className="pagination">
          <button disabled={page === 1} onClick={() => setPage(1)}>
            {"<< First"}
          </button>
          <button
            disabled={page <= 1}
            onClick={() => {
              setPage((prev) => prev - 1);
            }}
          >
            {"<"}
          </button>

          {pagination(data.count).map((pageNumber, index) => {
            return (
              <button
                key={index}
                className={pageNumber === page ? "black-button" : ""}
                //  <button
                // key={index}
                // className={pageNumber === page ? "red-button" : "blue-button"}
                onClick={() => {
                  setPage(pageNumber);
                }}
              >
                {pageNumber}
              </button>
            );
          })}

          <button
            disabled={page >= Math.ceil(data.count / 100)}
            onClick={() => {
              setPage((prev) => prev + 1);
            }}
          >
            {">"}
          </button>
          <button
            disabled={page === totalPages}
            onClick={() => setPage(totalPages)}
          >
            {"Last >>"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Pagination;
