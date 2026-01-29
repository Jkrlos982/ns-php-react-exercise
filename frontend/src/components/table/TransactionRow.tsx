import React from 'react';
import type { Transaction } from '../../types/transaction';
import { formatDate } from '../../utils/formatters';
import { AmountCell } from './AmountCell';
import { TagList } from './TagList';

interface TransactionRowProps {
  transaction: Transaction;
  isEven: boolean;
}

export const TransactionRow: React.FC<TransactionRowProps> = ({ transaction, isEven }) => {
  const rowClass = isEven ? 'bg-gray-50' : 'bg-white';

  return (
    <tr className={rowClass}>
      <td className="px-6 py-4 whitespace-nowrap text-center text-sm text-gray-500">
        {formatDate(transaction.date)}
      </td>
      <td className="px-6 py-4 whitespace-nowrap text-left text-sm font-medium text-gray-900">
        {transaction.description}
      </td>
      <AmountCell amount={transaction.amount} type={transaction.type} />
      <td className="px-6 py-4 whitespace-nowrap text-center text-sm text-gray-500">
        {transaction.category_rel.name}
      </td>
      <TagList tags={transaction.tags} />
    </tr>
  );
};
