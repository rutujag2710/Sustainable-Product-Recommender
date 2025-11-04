import React, { createContext, useContext, useReducer, useCallback, useEffect } from 'react';
import { Product, FilterState, SortOption } from '../types';
import { products as dummyProducts } from '../data';
import { filterProducts, sortProducts, searchProducts, createDefaultFilterState, sortOptions } from '../utils/productUtils';
import { useLocalStorage } from '../hooks/useAsync';

// App State Interface
interface AppState {
  // Product data
  allProducts: Product[];
  filteredProducts: Product[];
  displayedProducts: Product[];
  
  // Search and filters
  searchQuery: string;
  filters: FilterState;
  sortOption: SortOption;
  
  // UI state
  isLoading: boolean;
  error: string | null;
  
  // Navigation state
  currentPage: number;
  itemsPerPage: number;
  
  // Data persistence
  lastUpdated: number;
  isInitialized: boolean;
}

// Action Types
type AppAction =
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_ERROR'; payload: string | null }
  | { type: 'SET_SEARCH_QUERY'; payload: string }
  | { type: 'SET_FILTERS'; payload: FilterState }
  | { type: 'SET_SORT_OPTION'; payload: SortOption }
  | { type: 'SET_CURRENT_PAGE'; payload: number }
  | { type: 'RESET_FILTERS' }
  | { type: 'APPLY_SEARCH_AND_FILTERS' }
  | { type: 'INITIALIZE_STATE'; payload: Partial<AppState> }
  | { type: 'PERSIST_STATE' };

// Context Interface
interface AppContextType {
  state: AppState;
  
  // Actions
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  setSearchQuery: (query: string) => void;
  setFilters: (filters: FilterState) => void;
  setSortOption: (sortOption: SortOption) => void;
  setCurrentPage: (page: number) => void;
  resetFilters: () => void;
  
  // Computed values
  getProductById: (id: string) => Product | undefined;
  getSimilarProducts: (productId: string) => Product[];
  getTotalPages: () => number;
  
  // Search and filter actions
  performSearch: (query: string, filters?: FilterState, sort?: SortOption) => void;
  
  // Data management
  refreshData: () => Promise<void>;
  clearError: () => void;
}

// Initial State
const initialState: AppState = {
  allProducts: dummyProducts,
  filteredProducts: dummyProducts,
  displayedProducts: dummyProducts.slice(0, 12), // Show first 12 products initially
  searchQuery: '',
  filters: createDefaultFilterState(),
  sortOption: sortOptions[0], // Default to sustainability score desc
  isLoading: false,
  error: null,
  currentPage: 1,
  itemsPerPage: 12,
  lastUpdated: Date.now(),
  isInitialized: false
};

// Reducer
const appReducer = (state: AppState, action: AppAction): AppState => {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, isLoading: action.payload };
      
    case 'SET_ERROR':
      return { ...state, error: action.payload, isLoading: false };
      
    case 'SET_SEARCH_QUERY':
      return { ...state, searchQuery: action.payload, currentPage: 1 };
      
    case 'SET_FILTERS':
      return { ...state, filters: action.payload, currentPage: 1 };
      
    case 'SET_SORT_OPTION':
      return { ...state, sortOption: action.payload, currentPage: 1 };
      
    case 'SET_CURRENT_PAGE':
      return { ...state, currentPage: action.payload };
      
    case 'RESET_FILTERS':
      return {
        ...state,
        filters: createDefaultFilterState(),
        searchQuery: '',
        currentPage: 1,
        lastUpdated: Date.now()
      };
      
    case 'APPLY_SEARCH_AND_FILTERS': {
      let result = state.allProducts;
      
      // Apply search first
      if (state.searchQuery.trim()) {
        result = searchProducts(result, state.searchQuery);
      }
      
      // Apply filters
      result = filterProducts(result, state.filters);
      
      // Apply sorting
      result = sortProducts(result, state.sortOption);
      
      // Calculate displayed products based on pagination
      const startIndex = (state.currentPage - 1) * state.itemsPerPage;
      const endIndex = startIndex + state.itemsPerPage;
      const displayedProducts = result.slice(startIndex, endIndex);
      
      return {
        ...state,
        filteredProducts: result,
        displayedProducts,
        isLoading: false,
        error: null,
        lastUpdated: Date.now()
      };
    }
    
    case 'INITIALIZE_STATE':
      return {
        ...state,
        ...action.payload,
        isInitialized: true,
        lastUpdated: Date.now()
      };
      
    case 'PERSIST_STATE':
      return {
        ...state,
        lastUpdated: Date.now()
      };
    
    default:
      return state;
  }
};

// Create Context
const AppContext = createContext<AppContextType | undefined>(undefined);

// Provider Component
export function AppProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(appReducer, initialState);
  
  // Persist state to localStorage
  const [persistedState, setPersistedState] = useLocalStorage('app-state', {
    searchQuery: '',
    filters: createDefaultFilterState(),
    sortOption: sortOptions[0],
    currentPage: 1
  });
  
  // Initialize state from localStorage on mount
  useEffect(() => {
    if (!state.isInitialized && persistedState) {
      try {
        dispatch({ 
          type: 'INITIALIZE_STATE', 
          payload: {
            searchQuery: persistedState.searchQuery || '',
            filters: persistedState.filters || createDefaultFilterState(),
            sortOption: persistedState.sortOption || sortOptions[0],
            currentPage: persistedState.currentPage || 1
          }
        });
      } catch (error) {
        console.warn('Failed to initialize state from localStorage:', error);
        dispatch({ type: 'SET_ERROR', payload: 'Failed to restore previous session' });
      }
    }
  }, [persistedState, state.isInitialized]);

  // Persist state changes to localStorage
  useEffect(() => {
    if (state.isInitialized) {
      try {
        setPersistedState({
          searchQuery: state.searchQuery,
          filters: state.filters,
          sortOption: state.sortOption,
          currentPage: state.currentPage
        });
      } catch (error) {
        console.warn('Failed to persist state to localStorage:', error);
      }
    }
  }, [state.searchQuery, state.filters, state.sortOption, state.currentPage, state.isInitialized, setPersistedState]);

  // Apply search and filters whenever relevant state changes
  useEffect(() => {
    if (state.isInitialized) {
      dispatch({ type: 'SET_LOADING', payload: true });
      
      // Simulate async operation with a small delay for better UX
      const timeoutId = setTimeout(() => {
        try {
          dispatch({ type: 'APPLY_SEARCH_AND_FILTERS' });
        } catch (error) {
          console.error('Error applying search and filters:', error);
          dispatch({ type: 'SET_ERROR', payload: 'Failed to filter products' });
        }
      }, 100);
      
      return () => clearTimeout(timeoutId);
    }
  }, [state.searchQuery, state.filters, state.sortOption, state.currentPage, state.isInitialized]);
  
  // Action creators
  const setLoading = useCallback((loading: boolean) => {
    dispatch({ type: 'SET_LOADING', payload: loading });
  }, []);
  
  const setError = useCallback((error: string | null) => {
    dispatch({ type: 'SET_ERROR', payload: error });
  }, []);
  
  const setSearchQuery = useCallback((query: string) => {
    dispatch({ type: 'SET_SEARCH_QUERY', payload: query });
  }, []);
  
  const setFilters = useCallback((filters: FilterState) => {
    dispatch({ type: 'SET_FILTERS', payload: filters });
  }, []);
  
  const setSortOption = useCallback((sortOption: SortOption) => {
    dispatch({ type: 'SET_SORT_OPTION', payload: sortOption });
  }, []);
  
  const setCurrentPage = useCallback((page: number) => {
    dispatch({ type: 'SET_CURRENT_PAGE', payload: page });
  }, []);
  
  const resetFilters = useCallback(() => {
    dispatch({ type: 'RESET_FILTERS' });
  }, []);
  
  // Computed values
  const getProductById = useCallback((id: string): Product | undefined => {
    return state.allProducts.find(product => product.id === id);
  }, [state.allProducts]);
  
  const getSimilarProducts = useCallback((productId: string): Product[] => {
    const product = getProductById(productId);
    if (!product || !product.similarProducts) {
      return [];
    }
    
    return product.similarProducts
      .map((id: string) => getProductById(id))
      .filter((p): p is Product => p !== undefined);
  }, [getProductById]);
  
  const getTotalPages = useCallback((): number => {
    return Math.ceil(state.filteredProducts.length / state.itemsPerPage);
  }, [state.filteredProducts.length, state.itemsPerPage]);
  
  const performSearch = useCallback((query: string, filters?: FilterState, sort?: SortOption) => {
    dispatch({ type: 'SET_LOADING', payload: true });
    
    if (query !== state.searchQuery) {
      dispatch({ type: 'SET_SEARCH_QUERY', payload: query });
    }
    
    if (filters && filters !== state.filters) {
      dispatch({ type: 'SET_FILTERS', payload: filters });
    }
    
    if (sort && sort !== state.sortOption) {
      dispatch({ type: 'SET_SORT_OPTION', payload: sort });
    }
  }, [state.searchQuery, state.filters, state.sortOption]);

  const refreshData = useCallback(async () => {
    dispatch({ type: 'SET_LOADING', payload: true });
    try {
      // In a real app, this would fetch fresh data from an API
      // For now, we'll just reset to the dummy data
      dispatch({ type: 'APPLY_SEARCH_AND_FILTERS' });
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to refresh data';
      dispatch({ type: 'SET_ERROR', payload: errorMessage });
    }
  }, []);

  const clearError = useCallback(() => {
    dispatch({ type: 'SET_ERROR', payload: null });
  }, []);
  
  const contextValue: AppContextType = {
    state,
    setLoading,
    setError,
    setSearchQuery,
    setFilters,
    setSortOption,
    setCurrentPage,
    resetFilters,
    getProductById,
    getSimilarProducts,
    getTotalPages,
    performSearch,
    refreshData,
    clearError
  };
  
  return (
    <AppContext.Provider value={contextValue}>
      {children}
    </AppContext.Provider>
  );
}

// Hook to use the context
export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}