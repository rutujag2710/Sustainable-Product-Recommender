import { useState, useCallback, useRef, useEffect } from 'react';
import { useApp } from '../context/AppContext';

interface LoadingState {
  [key: string]: boolean;
}

/**
 * Hook for managing multiple loading states
 */
export function useLoadingStates() {
  const [loadingStates, setLoadingStates] = useState<LoadingState>({});
  const { state } = useApp();
  
  const setLoading = useCallback((key: string, loading: boolean) => {
    setLoadingStates(prev => ({
      ...prev,
      [key]: loading
    }));
  }, []);
  
  const isLoading = useCallback((key: string): boolean => {
    return loadingStates[key] || false;
  }, [loadingStates]);
  
  const isAnyLoading = useCallback((): boolean => {
    return Object.values(loadingStates).some(loading => loading) || state.isLoading;
  }, [loadingStates, state.isLoading]);
  
  const clearAllLoading = useCallback(() => {
    setLoadingStates({});
  }, []);
  
  const withLoading = useCallback(async <T>(
    key: string,
    asyncOperation: () => Promise<T>
  ): Promise<T | null> => {
    setLoading(key, true);
    
    try {
      const result = await asyncOperation();
      setLoading(key, false);
      return result;
    } catch (error) {
      setLoading(key, false);
      throw error;
    }
  }, [setLoading]);
  
  return {
    loadingStates,
    setLoading,
    isLoading,
    isAnyLoading,
    clearAllLoading,
    withLoading
  };
}

/**
 * Hook for managing skeleton loading states
 */
export function useSkeletonLoading() {
  const [showSkeleton, setShowSkeleton] = useState(true);
  const [minLoadingTime] = useState(500); // Minimum time to show skeleton
  const startTime = useRef<number>(Date.now());
  
  const hideSkeletonAfterMinTime = useCallback(() => {
    const elapsed = Date.now() - startTime.current;
    const remainingTime = Math.max(0, minLoadingTime - elapsed);
    
    setTimeout(() => {
      setShowSkeleton(false);
    }, remainingTime);
  }, [minLoadingTime]);
  
  const resetSkeleton = useCallback(() => {
    setShowSkeleton(true);
    startTime.current = Date.now();
  }, []);
  
  return {
    showSkeleton,
    hideSkeletonAfterMinTime,
    resetSkeleton
  };
}

/**
 * Hook for managing progressive loading
 */
export function useProgressiveLoading<T>(
  items: T[],
  batchSize: number = 10,
  delay: number = 100
) {
  const [loadedItems, setLoadedItems] = useState<T[]>([]);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const timeoutRef = useRef<NodeJS.Timeout>();
  
  const loadNextBatch = useCallback(() => {
    if (isLoadingMore || !hasMore) return;
    
    setIsLoadingMore(true);
    
    timeoutRef.current = setTimeout(() => {
      setLoadedItems(prev => {
        const nextBatch = items.slice(prev.length, prev.length + batchSize);
        const newItems = [...prev, ...nextBatch];
        
        if (newItems.length >= items.length) {
          setHasMore(false);
        }
        
        setIsLoadingMore(false);
        return newItems;
      });
    }, delay);
  }, [items, batchSize, delay, isLoadingMore, hasMore]);
  
  const reset = useCallback(() => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    setLoadedItems([]);
    setIsLoadingMore(false);
    setHasMore(true);
  }, []);
  
  // Load initial batch
  useEffect(() => {
    if (loadedItems.length === 0 && items.length > 0) {
      loadNextBatch();
    }
  }, [items, loadedItems.length, loadNextBatch]);
  
  // Reset when items change
  useEffect(() => {
    reset();
  }, [items, reset]);
  
  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);
  
  return {
    loadedItems,
    isLoadingMore,
    hasMore,
    loadNextBatch,
    reset,
    progress: items.length > 0 ? (loadedItems.length / items.length) * 100 : 0
  };
}

/**
 * Hook for immediate loading (no lazy loading)
 * Always returns true for immediate loading
 */
export function useLazyLoading() {
  const targetRef = useRef<HTMLElement>(null);
  
  // Always return true - no lazy loading
  return {
    targetRef,
    isIntersecting: true,
    hasLoaded: true,
    reset: () => {}
  };
}