import { useCallback, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { useToast } from '../context/ToastContext';

/**
 * Hook for centralized error handling
 */
export function useErrorHandling() {
  const { state, clearError } = useApp();
  const { showToast } = useToast();
  
  // Show toast notifications for errors
  useEffect(() => {
    if (state.error) {
      showToast({
        title: 'Error',
        description: state.error,
        variant: 'error',
        duration: 5000
      });
    }
  }, [state.error, showToast]);
  
  const handleError = useCallback((error: Error | string, context?: string) => {
    const errorMessage = error instanceof Error ? error.message : error;
    const fullMessage = context ? `${context}: ${errorMessage}` : errorMessage;
    
    console.error('Application Error:', fullMessage, error);
    
    showToast({
      title: 'Something went wrong',
      description: fullMessage,
      variant: 'error',
      duration: 5000
    });
  }, [showToast]);
  
  const handleAsyncError = useCallback(async <T>(
    asyncOperation: () => Promise<T>,
    context?: string
  ): Promise<T | null> => {
    try {
      return await asyncOperation();
    } catch (error) {
      handleError(error as Error, context);
      return null;
    }
  }, [handleError]);
  
  return {
    error: state.error,
    hasError: !!state.error,
    clearError,
    handleError,
    handleAsyncError
  };
}

/**
 * Hook for handling loading states with error recovery
 */
export function useLoadingState() {
  const { state, setLoading, setError } = useApp();
  
  const withLoading = useCallback(async <T>(
    asyncOperation: () => Promise<T>,
    errorMessage?: string
  ): Promise<T | null> => {
    setLoading(true);
    setError(null);
    
    try {
      const result = await asyncOperation();
      setLoading(false);
      return result;
    } catch (error) {
      const message = errorMessage || (error instanceof Error ? error.message : 'Operation failed');
      setError(message);
      setLoading(false);
      return null;
    }
  }, [setLoading, setError]);
  
  return {
    isLoading: state.isLoading,
    withLoading
  };
}

/**
 * Hook for retry functionality with exponential backoff
 */
export function useRetryWithBackoff(maxRetries: number = 3, baseDelay: number = 1000) {
  const { handleError } = useErrorHandling();
  
  const retryOperation = useCallback(async <T>(
    operation: () => Promise<T>,
    context?: string
  ): Promise<T | null> => {
    let lastError: Error;
    
    for (let attempt = 0; attempt <= maxRetries; attempt++) {
      try {
        if (attempt > 0) {
          const delay = baseDelay * Math.pow(2, attempt - 1);
          await new Promise(resolve => setTimeout(resolve, delay));
        }
        
        return await operation();
      } catch (error) {
        lastError = error instanceof Error ? error : new Error('Unknown error');
        
        if (attempt === maxRetries) {
          handleError(lastError, context);
          return null;
        }
      }
    }
    
    return null;
  }, [maxRetries, baseDelay, handleError]);
  
  return {
    retryOperation
  };
}