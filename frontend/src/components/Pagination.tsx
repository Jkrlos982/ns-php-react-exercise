import React from 'react';

interface PaginationProps {
  page: number;
  totalPages: number;
  total: number;
  onPrevious: () => void;
  onNext: () => void;
}

export const Pagination: React.FC<PaginationProps> = ({
  page,
  totalPages,
  total,
  onPrevious,
  onNext,
}) => {
  const isFirstPage = page === 1;
  const isLastPage = page >= totalPages;

  return (
    <div className="px-4 py-3 flex items-center justify-between border-t border-gray-200 sm:px-6">
      <div className="text-sm text-gray-700">
        Showing page {page} of {totalPages} ({total} total)
      </div>
      <div className="flex gap-2">
        <button
          onClick={onPrevious}
          disabled={isFirstPage}
          className="px-4 py-2 text-sm bg-gray-200 rounded disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-300"
        >
          Previous
        </button>
        <button
          onClick={onNext}
          disabled={isLastPage}
          className="px-4 py-2 text-sm bg-gray-200 rounded disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-300"
        >
          Next
        </button>
      </div>
    </div>
  );
};
