function Pagination({
  currentPage,
  totalPages,
  setCurrentPage,
}) {
  if (totalPages <= 1) return null;

  return (
    <div className="pagination">

      <button
        disabled={currentPage === 1}
        onClick={() =>
          setCurrentPage(currentPage - 1)
        }
      >
        ◀ Previous
      </button>

      {Array.from(
        { length: totalPages },
        (_, i) => (
          <button
            key={i + 1}
            className={
              currentPage === i + 1
                ? "active"
                : ""
            }
            onClick={() =>
              setCurrentPage(i + 1)
            }
          >
            {i + 1}
          </button>
        )
      )}

      <button
        disabled={currentPage === totalPages}
        onClick={() =>
          setCurrentPage(currentPage + 1)
        }
      >
        Next ▶
      </button>

    </div>
  );
}

export default Pagination;