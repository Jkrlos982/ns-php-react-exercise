import React from 'react';
import { formatCurrency } from '../../utils/formatters';

interface AmountCellProps {
  amount: number;
  type: string;
}

export const AmountCell: React.FC<AmountCellProps> = ({ amount, type }) => {
  const colorClass = type === 'credit' ? 'text-green-600' : 'text-red-600';

  return (
    <td className="px-6 py-4 whitespace-nowrap text-center text-sm text-gray-900">
      <span className={colorClass}>{formatCurrency(amount)}</span>
    </td>
  );
};
