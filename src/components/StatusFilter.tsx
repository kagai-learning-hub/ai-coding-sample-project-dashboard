import type { ProjectStatus } from '../types/project';

type FilterOption = 'すべて' | ProjectStatus;

interface StatusFilterProps {
  selectedFilter: FilterOption;
  onFilterChange: (filter: FilterOption) => void;
}

const filterOptions: FilterOption[] = ['すべて', '未着手', '進行中', '完了', '遅延'];

export function StatusFilter({ selectedFilter, onFilterChange }: StatusFilterProps) {
  return (
    <div className="flex gap-2 flex-wrap">
      {filterOptions.map((option) => {
        const isSelected = selectedFilter === option;
        return (
          <button
            key={option}
            onClick={() => onFilterChange(option)}
            className="px-4 py-2 rounded-full font-medium transition-colors"
            style={{
              backgroundColor: isSelected ? '#4f46e5' : '#f3f4f6',
              color: isSelected ? '#ffffff' : '#4b5563',
            }}
            onMouseEnter={(e) => {
              if (!isSelected) {
                e.currentTarget.style.backgroundColor = '#e5e7eb';
              }
            }}
            onMouseLeave={(e) => {
              if (!isSelected) {
                e.currentTarget.style.backgroundColor = '#f3f4f6';
              }
            }}
          >
            {option}
          </button>
        );
      })}
    </div>
  );
}

export type { FilterOption };
