import { useEffect, useState, useCallback } from 'react';
import type { GridResponse, SortableColumn, SortOrder } from '../types/transaction';
import { transactionApi } from '../services/transactionApi';
import { DEFAULT_PAGE_SIZE, DEFAULT_SORT_COLUMN, DEFAULT_SORT_ORDER } from '../constants/grid';

interface UseTransactionGridReturn {
  data: GridResponse | null;
  loading: boolean;
  error: string | null;
  sortBy: SortableColumn;
  sortOrder: SortOrder;
  handleSort: (column: SortableColumn) => void;
  goToPreviousPage: () => void;
  goToNextPage: () => void;
}

export function useTransactionGrid(): UseTransactionGridReturn {
  const [data, setData] = useState<GridResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const [sortBy, setSortBy] = useState<SortableColumn>(DEFAULT_SORT_COLUMN);
  const [sortOrder, setSortOrder] = useState<SortOrder>(DEFAULT_SORT_ORDER);

  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      const result = await transactionApi.getGrid({
        page,
        size: DEFAULT_PAGE_SIZE,
        sortBy,
        sortOrder,
      });
      setData(result);
      setError(null);
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  }, [page, sortBy, sortOrder]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const handleSort = useCallback((column: SortableColumn) => {
    if (sortBy === column) {
      setSortOrder((prev) => (prev === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortBy(column);
      setSortOrder('asc');
    }
    setPage(1);
  }, [sortBy]);

  const goToPreviousPage = useCallback(() => {
    setPage((p) => Math.max(1, p - 1));
  }, []);

  const goToNextPage = useCallback(() => {
    if (data) {
      setPage((p) => Math.min(data.total_pages, p + 1));
    }
  }, [data]);

  return {
    data,
    loading,
    error,
    sortBy,
    sortOrder,
    handleSort,
    goToPreviousPage,
    goToNextPage,
  };
}
