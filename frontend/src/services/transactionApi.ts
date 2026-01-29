import type { GridResponse, SortableColumn, SortOrder } from '../types/transaction';

const API_BASE = import.meta.env.VITE_BACKEND_URL;

export interface GridParams {
  page: number;
  size: number;
  sortBy: SortableColumn;
  sortOrder: SortOrder;
}

export const transactionApi = {
  getGrid: async (params: GridParams): Promise<GridResponse> => {
    const url = new URL(`${API_BASE}/api/v1/transactions/grid`);
    url.searchParams.set('page', params.page.toString());
    url.searchParams.set('size', params.size.toString());
    url.searchParams.set('sort_by', params.sortBy);
    url.searchParams.set('sort_order', params.sortOrder);

    const response = await fetch(url.toString());

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    return response.json();
  },
};
