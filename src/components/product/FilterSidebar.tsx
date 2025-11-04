import React from 'react';
import { FilterState } from '../../types';
import { Checkbox } from '../ui/checkbox';
import { Slider } from '../ui/slider';
import { Button } from '../ui/button';
import { categories, brands, ecoTags } from '../../data';

interface FilterSidebarProps {
  filters: FilterState;
  onFilterChange: (filters: FilterState) => void;
  onClearFilters: () => void;
}

export function FilterSidebar({ filters, onFilterChange, onClearFilters }: FilterSidebarProps) {
  const handleCategoryChange = (category: string, checked: boolean) => {
    const newCategories = checked
      ? [...filters.categories, category]
      : filters.categories.filter(c => c !== category);
    
    onFilterChange({
      ...filters,
      categories: newCategories
    });
  };

  const handleBrandChange = (brand: string, checked: boolean) => {
    const newBrands = checked
      ? [...filters.brands, brand]
      : filters.brands.filter(b => b !== brand);
    
    onFilterChange({
      ...filters,
      brands: newBrands
    });
  };

  const handleEcoTagChange = (tagId: string, checked: boolean) => {
    const newEcoTags = checked
      ? [...filters.ecoTags, tagId]
      : filters.ecoTags.filter(t => t !== tagId);
    
    onFilterChange({
      ...filters,
      ecoTags: newEcoTags
    });
  };

  const handleMinRatingChange = (value: number) => {
    onFilterChange({
      ...filters,
      minRating: value
    });
  };

  const handleMaxRatingChange = (value: number) => {
    onFilterChange({
      ...filters,
      maxRating: value
    });
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-sm border">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-neutral-900">Filters</h3>
        <Button 
          variant="ghost" 
          size="sm" 
          onClick={onClearFilters}
          className="text-primary-600 hover:text-primary-700"
        >
          Clear All
        </Button>
      </div>

      <div className="space-y-6">
        {/* Sustainability Rating */}
        <div>
          <h4 className="font-medium text-neutral-900 mb-3">Sustainability Rating</h4>
          <div className="space-y-3">
            <div>
              <label className="block text-sm text-neutral-600 mb-1">
                Minimum: {filters.minRating}
              </label>
              <Slider
                min={0}
                max={100}
                value={filters.minRating}
                onChange={(e) => handleMinRatingChange(Number(e.target.value))}
                className="w-full"
              />
            </div>
            <div>
              <label className="block text-sm text-neutral-600 mb-1">
                Maximum: {filters.maxRating}
              </label>
              <Slider
                min={0}
                max={100}
                value={filters.maxRating}
                onChange={(e) => handleMaxRatingChange(Number(e.target.value))}
                className="w-full"
              />
            </div>
          </div>
        </div>

        {/* Categories */}
        <div>
          <h4 className="font-medium text-neutral-900 mb-3">Categories</h4>
          <div className="space-y-2">
            {categories.map((category) => (
              <label key={category} className="flex items-center space-x-2 cursor-pointer">
                <Checkbox
                  checked={filters.categories.includes(category)}
                  onChange={(e) => handleCategoryChange(category, e.target.checked)}
                />
                <span className="text-sm text-neutral-700">{category}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Brands */}
        <div>
          <h4 className="font-medium text-neutral-900 mb-3">Brands</h4>
          <div className="space-y-2 max-h-48 overflow-y-auto">
            {brands.map((brand) => (
              <label key={brand} className="flex items-center space-x-2 cursor-pointer">
                <Checkbox
                  checked={filters.brands.includes(brand)}
                  onChange={(e) => handleBrandChange(brand, e.target.checked)}
                />
                <span className="text-sm text-neutral-700">{brand}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Eco Tags */}
        <div>
          <h4 className="font-medium text-neutral-900 mb-3">Eco Tags</h4>
          <div className="space-y-2">
            {ecoTags.map((tag) => (
              <label key={tag.id} className="flex items-center space-x-2 cursor-pointer">
                <Checkbox
                  checked={filters.ecoTags.includes(tag.id)}
                  onChange={(e) => handleEcoTagChange(tag.id, e.target.checked)}
                />
                <span className="text-sm text-neutral-700">{tag.name}</span>
              </label>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}