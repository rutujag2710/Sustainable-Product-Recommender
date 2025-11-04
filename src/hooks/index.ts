export * from './useProducts';
export * from './useAsync';
export { useSearch, useSearchHistory } from './useSearch';
export * from './useErrorHandling';
export * from './useDataPersistence';
export * from './useDataFlow';
export * from './useFocusManagement';
export * from './useKeyboardNavigation';

// Loading states hooks
export { useLazyLoading as useLoadingLazyLoading } from './useLoadingStates';

// Performance hooks
export { 
  useRenderPerformance,
  useLazyLoading as usePerformanceLazyLoading,
  useOptimizedScroll,
  useOptimizedResize,
  useImagePreload,
  useVirtualScroll,
  useNetworkStatus,
  useMemoryMonitor
} from './usePerformance';