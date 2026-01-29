export interface Tag {
  id: number;
  name: string;
}

export interface Category {
  id: number;
  name: string;
}

export interface Transaction {
  id: number;
  description: string;
  amount: number;
  type: string;
  category_rel: Category;
  date: string;
  tags: Tag[];
}

export interface GridResponse {
  items: Transaction[];
  total: number;
  page: number;
  size: number;
  total_pages: number;
}

export type SortOrder = 'asc' | 'desc';

export type SortableColumn = 'date' | 'description' | 'amount' | 'type' | 'category';
