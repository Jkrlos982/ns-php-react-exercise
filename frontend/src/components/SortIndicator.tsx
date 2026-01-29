import React from 'react';
import type { SortOrder } from '../types/transaction';

interface SortIndicatorProps {
  active: boolean;
  order: SortOrder;
}

export const SortIndicator: React.FC<SortIndicatorProps> = ({ active, order }) => {
  if (!active) return null;
  return <span className="ml-1">{order === 'asc' ? '▲' : '▼'}</span>;
};
