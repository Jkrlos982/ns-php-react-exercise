import React from 'react';

interface EmptyStateProps {
  message: string;
}

export const EmptyState: React.FC<EmptyStateProps> = ({ message }) => {
  return (
    <tr>
      <td colSpan={5} className="px-6 py-8 text-center text-gray-500">
        {message}
      </td>
    </tr>
  );
};
