import { useCallback, useMemo } from 'react';
import { useApp } from '../context/AppContext';
import { FilterState, SortOption, Product } from '../types';
import { useDebounce, useLocalStorage } from './useAsync';

/**
 * Hook for managing search functionality with debouncing
 */
export function useSearch() {
  const { state, setSearchQuery, performSearch } = useApp();
  
  // Debounce search query to avoid excessive filtering
  const debouncedSearchQuery = useDebounce(state.searchQuery, 300);
  
  const search = useCallback((query: string, filters?: FilterState, sort?: SortOption) => {
    performSearch(query, filters, sort);
  }, [performSearch]);
  
  const clearSearch = useCallback(() => {
    setSearchQuery('');
  }, [setSearchQuery]);
  
  const hasSearchQuery = useMemo(() => {
    return state.searchQuery.trim().length > 0;
  }, [state.searchQuery]);
  
  const searchSuggestions = useMemo(() => {
    if (!hasSearchQuery || state.searchQuery.length < 2) {
      return [];
    }
    
    const query = state.searchQuery.toLowerCase();
    const suggestions = new Set<string>();
    
    // Add matching product names
    state.allProducts.forEach((product: Product) => {
      if (product.name.toLowerCase().includes(query)) {
        suggestions.add(product.name);
      }
      
      // Add matching categories
      if (product.category.toLowerCase().includes(query)) {
        suggestions.add(product.category);
      }
      
      // Add matching brands
      if (product.brand.toLowerCase().includes(query)) {
        suggestions.add(product.brand);
      }
      
      // Add matching eco tags
      product.ecoTags.forEach((tag: any) => {
        if (tag.name.toLowerCase().includes(query)) {
          suggestions.add(tag.name);
        }
      });
    });
    
    return Array.from(suggestions).slice(0, 5); // Limit to 5 suggestions
  }, [state.searchQuery, state.allProducts, hasSearchQuery]);
  
  return {
    searchQuery: state.searchQuery,
    debouncedSearchQuery,
    setSearchQuery,
    search,
    clearSearch,
    hasSearchQuery,
    searchSuggestions,
    isSearching: state.isLoading && hasSearchQuery,
    searchResults: state.filteredProducts,
    totalResults: state.filteredProducts.length
  };
}

/**
 * Hook for managing search history
 */
export function useSearchHistory() {
  const [searchHistory, setSearchHistory] = useLocalStorage<string[]>('search-history', []);
  
  const addToHistory = useCallback((query: string) => {
    if (!query.trim() || query.length < 2) return;
    
    setSearchHistory((prev: string[]) => {
      const filtered = prev.filter(item => item !== query);
      return [query, ...filtered].slice(0, 10); // Keep only last 10 searches
    });
  }, [setSearchHistory]);
  
  const removeFromHistory = useCallback((query: string) => {
    setSearchHistory((prev: string[]) => prev.filter(item => item !== query));
  }, [setSearchHistory]);
  
  const clearHistory = useCallback(() => {
    setSearchHistory([]);
  }, [setSearchHistory]);
  
  return {
    searchHistory,
    addToHistory,
    removeFromHistory,
    clearHistory
  };
}

  