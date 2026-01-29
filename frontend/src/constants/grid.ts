import type { SortableColumn, SortOrder } from '../types/transaction';

export const DEFAULT_PAGE_SIZE = 10;
export const DEFAULT_SORT_COLUMN: SortableColumn = 'date';
export const DEFAULT_SORT_ORDER: SortOrder = 'desc';

export const SORTABLE_COLUMNS: SortableColumn[] = ['date', 'description', 'amount', 'type', 'category'];
