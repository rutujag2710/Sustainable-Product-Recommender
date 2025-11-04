import { useCallback, useEffect, useRef } from 'react';
import { useApp } from '../context/AppContext';
import { FilterState, SortOption } from '../types';
import { useLocalStorage } from './useAsync';

interface PersistedAppState {
  searchQuery: string;
  filters: FilterState;
  sortOption: SortOption;
  currentPage: number;
  lastUpdated: number;
}

/**
 * Hook for managing data persistence across sessions
 */
export function useDataPersistence() {
  const { state } = useApp();
  const [persistedState, setPersistedState] = useLocalStorage<PersistedAppState | null>('app-state-v2', null);
  const lastSaveTime = useRef<number>(0);
  const saveTimeout = useRef<NodeJS.Timeout>();
  
  // Debounced save to localStorage
  const saveState = useCallback(() => {
    if (saveTimeout.current) {
      clearTimeout(saveTimeout.current);
    }
    
    saveTimeout.current = setTimeout(() => {
      const now = Date.now();
      if (now - lastSaveTime.current > 1000) { // Throttle saves to once per second
        const stateToSave: PersistedAppState = {
          searchQuery: state.searchQuery,
          filters: state.filters,
          sortOption: state.sortOption,
          currentPage: state.currentPage,
          lastUpdated: now
        };
        
        setPersistedState(stateToSave);
        lastSaveTime.current = now;
      }
    }, 500); // Debounce by 500ms
  }, [state.searchQuery, state.filters, state.sortOption, state.currentPage, setPersistedState]);
  
  // Save state when relevant data changes
  useEffect(() => {
    if (state.isInitialized) {
      saveState();
    }
  }, [state.searchQuery, state.filters, state.sortOption, state.currentPage, state.isInitialized, saveState]);
  
  // Cleanup timeout on unmount
  useEffect(() => {
    return () => {
      if (saveTimeout.current) {
        clearTimeout(saveTimeout.current);
      }
    };
  }, []);
  
  const clearPersistedState = useCallback(() => {
    setPersistedState(null);
  }, [setPersistedState]);
  
  const getPersistedState = useCallback((): PersistedAppState | null => {
    return persistedState;
  }, [persistedState]);
  
  const hasPersistedState = useCallback((): boolean => {
    return persistedState !== null && persistedState.lastUpdated > 0;
  }, [persistedState]);
  
  return {
    persistedState,
    clearPersistedState,
    getPersistedState,
    hasPersistedState,
    saveState
  };
}

/**
 * Hook for managing user preferences
 */
export function useUserPreferences() {
  const [preferences, setPreferences] = useLocalStorage('user-preferences', {
    itemsPerPage: 12,
    defaultSortOption: 'sustainability',
    showAnimations: true,
    autoSaveFilters: true,
    showTooltips: true
  });
  
  const updatePreference = useCallback(<K extends keyof typeof preferences>(
    key: K,
    value: typeof preferences[K]
  ) => {
    setPreferences((prev: typeof preferences) => ({
      ...prev,
      [key]: value
    }));
  }, [setPreferences]);
  
  const resetPreferences = useCallback(() => {
    setPreferences({
      itemsPerPage: 12,
      defaultSortOption: 'sustainability',
      showAnimations: true,
      autoSaveFilters: true,
      showTooltips: true
    });
  }, [setPreferences]);
  
  return {
    preferences,
    updatePreference,
    resetPreferences
  };
}

/**
 * Hook for managing recently viewed products
 */
export function useRecentlyViewed() {
  const [recentlyViewed, setRecentlyViewed] = useLocalStorage<string[]>('recently-viewed', []);
  
  const addToRecentlyViewed = useCallback((productId: string) => {
    setRecentlyViewed((prev: string[]) => {
      const filtered = prev.filter(id => id !== productId);
      return [productId, ...filtered].slice(0, 10); // Keep only last 10 viewed products
    });
  }, [setRecentlyViewed]);
  
  const removeFromRecentlyViewed = useCallback((productId: string) => {
    setRecentlyViewed((prev: string[]) => prev.filter(id => id !== productId));
  }, [setRecentlyViewed]);
  
  const clearRecentlyViewed = useCallback(() => {
    setRecentlyViewed([]);
  }, [setRecentlyViewed]);
  
  return {
    recentlyViewed,
    addToRecentlyViewed,
    removeFromRecentlyViewed,
    clearRecentlyViewed
  };
}

/**
 * Hook for managing favorites/bookmarks
 */
export function useFavorites() {
  const [favorites, setFavorites] = useLocalStorage<string[]>('favorites', []);
  
  const addToFavorites = useCallback((productId: string) => {
    setFavorites((prev: string[]) => {
      if (prev.includes(productId)) {
        return prev;
      }
      return [...prev, productId];
    });
  }, [setFavorites]);
  
  const removeFromFavorites = useCallback((productId: string) => {
    setFavorites((prev: string[]) => prev.filter(id => id !== productId));
  }, [setFavorites]);
  
  const toggleFavorite = useCallback((productId: string) => {
    setFavorites((prev: string[]) => {
      if (prev.includes(productId)) {
        return prev.filter(id => id !== productId);
      }
      return [...prev, productId];
    });
  }, [setFavorites]);
  
  const isFavorite = useCallback((productId: string): boolean => {
    return favorites.includes(productId);
  }, [favorites]);
  
  const clearFavorites = useCallback(() => {
    setFavorites([]);
  }, [setFavorites]);
  
  return {
    favorites,
    addToFavorites,
    removeFromFavorites,
    toggleFavorite,
    isFavorite,
    clearFavorites,
    favoriteCount: favorites.length
  };
}