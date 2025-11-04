import React from 'react';
import { SortOption } from '../../types';
import { Select } from '../ui/select';
import { sortOptions } from '../../utils/productUtils';

interface SortDropdownProps {
  currentSort: SortOption;
  onSortChange: (sortOption: SortOption) => void;
}

export function SortDropdown({ currentSort, onSortChange }: SortDropdownProps) {
  const handleSortChange = (value: string) => {
    const selectedOption = sortOptions.find(option => 
      `${option.value}-${option.direction}` === value
    );
    
    if (selectedOption) {
      onSortChange(selectedOption);
    }
  };

  const currentValue = `${currentSort.value}-${currentSort.direction}`;

  return (
    <div className="flex items-center space-x-2">
      <label htmlFor="sort-select" className="text-sm font-medium text-neutral-700 whitespace-nowrap">
        Sort by:
      </label>
      <Select
        id="sort-select"
        value={currentValue}
        onChange={(e) => handleSortChange(e.target.value)}
        className="min-w-[200px]"
      >
        {sortOptions.map((option) => (
          <option 
            key={`${option.value}-${option.direction}`} 
            value={`${option.value}-${option.direction}`}
          >
            {option.label}
          </option>
        ))}
      </Select>
    </div>
  );
}