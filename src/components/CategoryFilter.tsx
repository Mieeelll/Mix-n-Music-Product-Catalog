'use client';

import { Category, CATEGORY_LABELS } from '@/types/product';

interface CategoryFilterProps {
  selected: Category | 'all';
  onSelect: (category: Category | 'all') => void;
}

const ALL_CATEGORIES: (Category | 'all')[] = [
  'all',
  'guitars',
  'keyboards',
  'drums',
  'strings',
  'wind',
  'accessories',
];

export default function CategoryFilter({ selected, onSelect }: CategoryFilterProps) {
  return (
    <div
      className="flex flex-wrap justify-center gap-2 sm:gap-3"
      role="tablist"
      aria-label="Filter by category"
    >
      {ALL_CATEGORIES.map((cat) => {
        const label = cat === 'all' ? 'All Instruments' : CATEGORY_LABELS[cat];
        const isSelected = selected === cat;
        return (
          <button
            key={cat}
            type="button"
            role="tab"
            aria-selected={isSelected}
            onClick={() => onSelect(cat)}
            className={`
              rounded-full px-4 py-2.5 text-sm font-medium transition-all duration-200
              focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass-500
              ${isSelected
                ? 'bg-midnight-900 text-white shadow-md hover:bg-midnight-800'
                : 'bg-midnight-50 text-midnight-700 hover:bg-midnight-100 hover:text-midnight-900'
              }
            `}
          >
            {label}
          </button>
        );
      })}
    </div>
  );
}
