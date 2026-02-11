import React from "react";

interface Props {
  totalPages: number;
  currentPage: number;
  setCurrentPage: React.Dispatch<React.SetStateAction<number>>;
}

const PageControls = ({ totalPages, currentPage, setCurrentPage }: Props) => {
  const goToPage = (page: number) => {
    if (page >= 1 && page <= totalPages) setCurrentPage(page);
  };
  return (
    <div>
      {/* Pagination - Make sticky footer */}
      {totalPages > 1 && (
        <div className="flex justify-center items-center gap-2 mt-8">
          {/* First and Prev */}
          <button
            onClick={() => goToPage(1)}
            disabled={currentPage === 1}
            className="px-2 py-1 rounded hover:bg-gray-200 disabled:opacity-40"
          >
            «
          </button>
          <button
            onClick={() => goToPage(currentPage - 1)}
            disabled={currentPage === 1}
            className="px-2 py-1 rounded hover:bg-gray-200 disabled:opacity-40"
          >
            ‹
          </button>

          {/* Page numbers */}
          {Array.from({ length: totalPages }, (_, i) => i + 1)
            .filter(
              (page) =>
                page === 1 ||
                page === totalPages ||
                (page >= currentPage - 1 && page <= currentPage + 1),
            )
            .map((page, i, arr) => (
              <React.Fragment key={page}>
                {i > 0 && arr[i - 1] !== page - 1 && (
                  <span className="px-1">…</span>
                )}
                <button
                  onClick={() => goToPage(page)}
                  className={`w-8 h-8 rounded-full ${
                    currentPage === page
                      ? "bg-[#4a2c5e] text-white"
                      : "hover:bg-gray-200"
                  }`}
                >
                  {page}
                </button>
              </React.Fragment>
            ))}

          {/* Next and Last */}
          <button
            onClick={() => goToPage(currentPage + 1)}
            disabled={currentPage === totalPages}
            className="px-2 py-1 rounded hover:bg-gray-200 disabled:opacity-40"
          >
            ›
          </button>
          <button
            onClick={() => goToPage(totalPages)}
            disabled={currentPage === totalPages}
            className="px-2 py-1 rounded hover:bg-gray-200 disabled:opacity-40"
          >
            »
          </button>

          {/* Page dropdown */}
          <div className="ml-4 flex items-center text-gray-600">
            Page
            <select
              value={currentPage}
              onChange={(e) => goToPage(Number(e.target.value))}
              className="mx-2 border rounded px-2 py-1"
            >
              {Array.from({ length: totalPages }, (_, i) => (
                <option key={i + 1} value={i + 1}>
                  {i + 1}
                </option>
              ))}
            </select>
            of {totalPages}
          </div>
        </div>
      )}
    </div>
  );
};

export default PageControls;
