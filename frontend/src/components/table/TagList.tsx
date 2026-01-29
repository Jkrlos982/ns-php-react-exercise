import React from 'react';
import type { Tag } from '../../types/transaction';

interface TagListProps {
  tags: Tag[];
}

export const TagList: React.FC<TagListProps> = ({ tags }) => {
  return (
    <td className="px-6 py-4 whitespace-nowrap text-center">
      <div className="flex flex-wrap gap-1 justify-center">
        {tags.map((tag) => (
          <span
            key={tag.id}
            className="px-2 py-1 text-xs bg-blue-100 text-blue-800 rounded-full"
          >
            {tag.name}
          </span>
        ))}
      </div>
    </td>
  );
};
