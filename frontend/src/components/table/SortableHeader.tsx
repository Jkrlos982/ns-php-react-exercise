import React from 'react';
import type { SortableColumn, SortOrder } from '../../types/transaction';
import { SortIndicator } from '../SortIndicator';

interface SortableHeaderProps {
  column: SortableColumn;
  label: string;
  currentSort: SortableColumn;
  sortOrder: SortOrder;
  onSort: (column: SortableColumn) => void;
  align?: 'left' | 'center';
}

export const SortableHeader: React.FC<SortableHeaderProps> = ({
  column,
  label,
  currentSort,
  sortOrder,
  onSort,
  align = 'center',
}) => {
  const alignmentClass = align === 'left' ? 'text-left' : 'text-center';

  return (
    <th
      onClick={() => onSort(column)}
      className={`px-6 py-3 ${alignmentClass} text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100`}
    >
      {label} <SortIndicator active={currentSort === column} order={sortOrder} />
    </th>
  );
};
