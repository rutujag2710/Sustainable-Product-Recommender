import { useCallback, useMemo } from 'react';
import { useApp } from '../context/AppContext';
import { FilterState, SortOption, Product } from '../types';
import { getUniqueCategories, getUniqueBrands, getUniqueEcoTags, getSustainabilityStats } from '../utils/productUtils';

/**
 * Hook for managing product data and operations
 */
export function useProducts() {
  const { state, getProductById, getSimilarProducts } = useApp();
  
  // Memoized computed values
  const stats = useMemo(() => {
    return getSustainabilityStats(state.filteredProducts);
  }, [state.filteredProducts]);
  
  const filterOptions = useMemo(() => {
    return {
      categories: getUniqueCategories(state.allProducts),
      brands: getUniqueBrands(state.allProducts),
      ecoTags: getUniqueEcoTags(state.allProducts)
    };
  }, [state.allProducts]);
  
  return {
    // Product data
    products: state.displayedProducts,
    allProducts: state.allProducts,
    filteredProducts: state.filteredProducts,
    
    // Loading and error states
    isLoading: state.isLoading,
    error: state.error,
    
    // Statistics
    stats,
    filterOptions,
    
    // Helper functions
    getProductById,
    getSimilarProducts,
    
    // Pagination info
    currentPage: state.currentPage,
    totalPages: state.filteredProducts.length > 0 ? Math.ceil(state.filteredProducts.length / state.itemsPerPage) : 0,
    totalResults: state.filteredProducts.length,
    hasResults: state.filteredProducts.length > 0
  };
}



/**
 * Hook for managing filters
 */
export function useFilters() {
  const { state, setFilters, resetFilters } = useApp();
  
  const updateFilter = useCallback((key: keyof FilterState, value: any) => {
    const newFilters = { ...state.filters, [key]: value };
    setFilters(newFilters);
  }, [state.filters, setFilters]);
  
  const toggleCategory = useCallback((category: string) => {
    const categories = state.filters.categories.includes(category)
      ? state.filters.categories.filter(c => c !== category)
      : [...state.filters.categories, category];
    
    updateFilter('categories', categories);
  }, [state.filters.categories, updateFilter]);
  
  const toggleBrand = useCallback((brand: string) => {
    const brands = state.filters.brands.includes(brand)
      ? state.filters.brands.filter(b => b !== brand)
      : [...state.filters.brands, brand];
    
    updateFilter('brands', brands);
  }, [state.filters.brands, updateFilter]);
  
  const toggleEcoTag = useCallback((tagId: string) => {
    const ecoTags = state.filters.ecoTags.includes(tagId)
      ? state.filters.ecoTags.filter(t => t !== tagId)
      : [...state.filters.ecoTags, tagId];
    
    updateFilter('ecoTags', ecoTags);
  }, [state.filters.ecoTags, updateFilter]);
  
  const setRatingRange = useCallback((minRating: number, maxRating: number) => {
    const newFilters = { ...state.filters, minRating, maxRating };
    setFilters(newFilters);
  }, [state.filters, setFilters]);
  
  const hasActiveFilters = useMemo(() => {
    const { categories, brands, ecoTags, minRating, maxRating } = state.filters;
    return categories.length > 0 || brands.length > 0 || ecoTags.length > 0 || minRating > 0 || maxRating < 100;
  }, [state.filters]);
  
  const activeFilterCount = useMemo(() => {
    const { categories, brands, ecoTags, minRating, maxRating } = state.filters;
    let count = categories.length + brands.length + ecoTags.length;
    if (minRating > 0 || maxRating < 100) count += 1; // Rating range counts as one filter
    return count;
  }, [state.filters]);
  
  return {
    filters: state.filters,
    setFilters,
    updateFilter,
    toggleCategory,
    toggleBrand,
    toggleEcoTag,
    setRatingRange,
    resetFilters,
    hasActiveFilters,
    activeFilterCount
  };
}

/**
 * Hook for managing sorting
 */
export function useSorting() {
  const { state, setSortOption } = useApp();
  
  return {
    sortOption: state.sortOption,
    setSortOption,
    isLoading: state.isLoading
  };
}

/**
 * Hook for managing pagination
 */
export function usePagination() {
  const { state, setCurrentPage, getTotalPages } = useApp();
  
  const goToPage = useCallback((page: number) => {
    const totalPages = getTotalPages();
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  }, [setCurrentPage, getTotalPages]);
  
  const goToNextPage = useCallback(() => {
    const totalPages = getTotalPages();
    if (state.currentPage < totalPages) {
      setCurrentPage(state.currentPage + 1);
    }
  }, [state.currentPage, setCurrentPage, getTotalPages]);
  
  const goToPreviousPage = useCallback(() => {
    if (state.currentPage > 1) {
      setCurrentPage(state.currentPage - 1);
    }
  }, [state.currentPage, setCurrentPage]);
  
  const totalPages = getTotalPages();
  
  return {
    currentPage: state.currentPage,
    totalPages,
    itemsPerPage: state.itemsPerPage,
    goToPage,
    goToNextPage,
    goToPreviousPage,
    hasNextPage: state.currentPage < totalPages,
    hasPreviousPage: state.currentPage > 1,
    isLoading: state.isLoading
  };
}