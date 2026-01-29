import React from 'react';
import { useTransactionGrid } from '../hooks/useTransactionGrid';
import { SortableHeader } from './table/SortableHeader';
import { TransactionRow } from './table/TransactionRow';
import { Pagination } from './Pagination';
import { EmptyState } from './EmptyState';

const TransactionGrid: React.FC = () => {
  const {
    data,
    loading,
    error,
    sortBy,
    sortOrder,
    handleSort,
    goToPreviousPage,
    goToNextPage,
  } = useTransactionGrid();

  if (loading && !data) {
    return <div className="text-gray-700">Loading grid...</div>;
  }

  if (error) {
    return <div className="text-red-500">Error: {error}</div>;
  }

  if (!data) return null;

  return (
    <div className="bg-white shadow overflow-hidden sm:rounded-lg mt-8">
      <div className="px-4 py-5 sm:px-6">
        <h3 className="text-lg leading-6 font-medium text-gray-900">Transaction Grid</h3>
      </div>
      <div className="border-t border-gray-200">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <SortableHeader
                column="date"
                label="Date"
                currentSort={sortBy}
                sortOrder={sortOrder}
                onSort={handleSort}
              />
              <SortableHeader
                column="description"
                label="Description"
                currentSort={sortBy}
                sortOrder={sortOrder}
                onSort={handleSort}
                align="left"
              />
              <SortableHeader
                column="amount"
                label="Amount"
                currentSort={sortBy}
                sortOrder={sortOrder}
                onSort={handleSort}
              />
              <SortableHeader
                column="category"
                label="Category"
                currentSort={sortBy}
                sortOrder={sortOrder}
                onSort={handleSort}
              />
              <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                Tags
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {data.items.length === 0 ? (
              <EmptyState message="No transactions found" />
            ) : (
              data.items.map((transaction, index) => (
                <TransactionRow
                  key={transaction.id}
                  transaction={transaction}
                  isEven={index % 2 === 0}
                />
              ))
            )}
          </tbody>
        </table>
      </div>

      <Pagination
        page={data.page}
        totalPages={data.total_pages}
        total={data.total}
        onPrevious={goToPreviousPage}
        onNext={goToNextPage}
      />
    </div>
  );
};

export default React.memo(TransactionGrid);
