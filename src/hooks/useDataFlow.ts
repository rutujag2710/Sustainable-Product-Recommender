import { useCallback, useEffect, useMemo } from 'react';
import { useApp } from '../context/AppContext';
import { useErrorHandling } from './useErrorHandling';
import { useDataPersistence } from './useDataPersistence';
import { Product } from '../types';

/**
 * Comprehensive hook for managing data flow throughout the application
 */
export function useDataFlow() {
  const { state, refreshData, clearError } = useApp();
  const { handleAsyncError } = useErrorHandling();
  const { saveState, hasPersistedState, getPersistedState } = useDataPersistence();
  
  // Memoized computed values
  const computedValues = useMemo(() => {
    const hasActiveFilters = state.filters.categories.length > 0 || 
                            state.filters.brands.length > 0 || 
                            state.filters.ecoTags.length > 0 || 
                            state.filters.minRating > 0 || 
                            state.filters.maxRating < 100;
    
    const hasSearchQuery = state.searchQuery.trim().length > 0;
    
    const isFiltered = hasActiveFilters || hasSearchQuery;
    
    const resultStats = {
      total: state.allProducts.length,
      filtered: state.filteredProducts.length,
      displayed: state.displayedProducts.length,
      hasResults: state.filteredProducts.length > 0
    };
    
    return {
      hasActiveFilters,
      hasSearchQuery,
      isFiltered,
      resultStats
    };
  }, [state.filters, state.searchQuery, state.allProducts, state.filteredProducts, state.displayedProducts]);
  
  // Data refresh with error handling
  const safeRefreshData = useCallback(async () => {
    return handleAsyncError(
      () => refreshData(),
      'Failed to refresh product data'
    );
  }, [refreshData, handleAsyncError]);
  
  // Initialize data from persistence
  const initializeFromPersistence = useCallback(() => {
    if (hasPersistedState()) {
      const persistedState = getPersistedState();
      if (persistedState) {
        // The AppContext will handle the initialization
        console.log('Initializing from persisted state:', persistedState);
      }
    }
  }, [hasPersistedState, getPersistedState]);
  
  // Auto-save state changes
  useEffect(() => {
    if (state.isInitialized) {
      saveState();
    }
  }, [state.searchQuery, state.filters, state.sortOption, state.currentPage, state.isInitialized, saveState]);
  
  // Initialize on mount
  useEffect(() => {
    initializeFromPersistence();
  }, [initializeFromPersistence]);
  
  return {
    // State
    ...state,
    
    // Computed values
    ...computedValues,
    
    // Actions
    refreshData: safeRefreshData,
    clearError,
    
    // Status
    isReady: state.isInitialized && !state.isLoading,
    hasData: state.allProducts.length > 0
  };
}

/**
 * Hook for managing data synchronization across components
 */
export function useDataSync() {
  const { state } = useApp();
  
  // Track data changes
  const dataVersion = useMemo(() => {
    return `${state.lastUpdated}-${state.filteredProducts.length}`;
  }, [state.lastUpdated, state.filteredProducts.length]);
  
  // Sync status
  const syncStatus = useMemo(() => {
    if (state.isLoading) return 'syncing';
    if (state.error) return 'error';
    if (state.isInitialized) return 'synced';
    return 'initializing';
  }, [state.isLoading, state.error, state.isInitialized]);
  
  return {
    dataVersion,
    syncStatus,
    lastUpdated: state.lastUpdated,
    isStale: Date.now() - state.lastUpdated > 5 * 60 * 1000 // 5 minutes
  };
}

/**
 * Hook for managing data consistency across the application
 */
export function useDataConsistency() {
  const { state, getProductById, getSimilarProducts } = useApp();
  
  // Validate data consistency
  const validateConsistency = useCallback(() => {
    const issues: string[] = [];
    
    // Check if filtered products are subset of all products
    const allProductIds = new Set(state.allProducts.map(p => p.id));
    const invalidFiltered = state.filteredProducts.filter(p => !allProductIds.has(p.id));
    if (invalidFiltered.length > 0) {
      issues.push(`${invalidFiltered.length} filtered products not found in all products`);
    }
    
    // Check if displayed products are subset of filtered products
    const filteredProductIds = new Set(state.filteredProducts.map(p => p.id));
    const invalidDisplayed = state.displayedProducts.filter(p => !filteredProductIds.has(p.id));
    if (invalidDisplayed.length > 0) {
      issues.push(`${invalidDisplayed.length} displayed products not found in filtered products`);
    }
    
    // Check pagination consistency
    const expectedDisplayed = Math.min(
      state.itemsPerPage,
      Math.max(0, state.filteredProducts.length - (state.currentPage - 1) * state.itemsPerPage)
    );
    if (state.displayedProducts.length !== expectedDisplayed) {
      issues.push(`Expected ${expectedDisplayed} displayed products, got ${state.displayedProducts.length}`);
    }
    
    return {
      isConsistent: issues.length === 0,
      issues
    };
  }, [state]);
  
  // Get product with consistency check
  const getConsistentProduct = useCallback((id: string): Product | null => {
    const product = getProductById(id);
    if (!product) {
      console.warn(`Product with id ${id} not found`);
      return null;
    }
    return product;
  }, [getProductById]);
  
  // Get similar products with consistency check
  const getConsistentSimilarProducts = useCallback((productId: string): Product[] => {
    try {
      return getSimilarProducts(productId);
    } catch (error) {
      console.warn(`Failed to get similar products for ${productId}:`, error);
      return [];
    }
  }, [getSimilarProducts]);
  
  return {
    validateConsistency,
    getConsistentProduct,
    getConsistentSimilarProducts
  };
}