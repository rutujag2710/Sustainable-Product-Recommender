import { useState, useCallback, useEffect } from 'react';

interface AsyncState<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
}

interface UseAsyncOptions {
  immediate?: boolean;
  onSuccess?: (data: any) => void;
  onError?: (error: string) => void;
}

/**
 * Hook for managing async operations with loading and error states
 */
export function useAsync<T>(
  asyncFunction: () => Promise<T>,
  dependencies: any[] = [],
  options: UseAsyncOptions = {}
) {
  const { immediate = true, onSuccess, onError } = options;
  
  const [state, setState] = useState<AsyncState<T>>({
    data: null,
    loading: false,
    error: null
  });
  
  const execute = useCallback(async () => {
    setState((prev: AsyncState<T>) => ({ ...prev, loading: true, error: null }));
    
    try {
      const data = await asyncFunction();
      setState({ data, loading: false, error: null });
      
      if (onSuccess) {
        onSuccess(data);
      }
      
      return data;
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'An error occurred';
      setState({ data: null, loading: false, error: errorMessage });
      
      if (onError) {
        onError(errorMessage);
      }
      
      throw error;
    }
  }, [asyncFunction, onSuccess, onError]);
  
  useEffect(() => {
    if (immediate) {
      execute();
    }
  }, dependencies);
  
  const reset = useCallback(() => {
    setState({ data: null, loading: false, error: null });
  }, []);
  
  return {
    ...state,
    execute,
    reset
  };
}

/**
 * Hook for managing form submission states
 */
export function useFormSubmission<T = any>() {
  const [state, setState] = useState({
    isSubmitting: false,
    isSuccess: false,
    error: null as string | null
  });
  
  const submit = useCallback(async (submitFunction: () => Promise<T>) => {
    setState({ isSubmitting: true, isSuccess: false, error: null });
    
    try {
      const result = await submitFunction();
      setState({ isSubmitting: false, isSuccess: true, error: null });
      return result;
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Submission failed';
      setState({ isSubmitting: false, isSuccess: false, error: errorMessage });
      throw error;
    }
  }, []);
  
  const reset = useCallback(() => {
    setState({ isSubmitting: false, isSuccess: false, error: null });
  }, []);
  
  return {
    ...state,
    submit,
    reset
  };
}

/**
 * Hook for managing retry logic with exponential backoff
 */
export function useRetry(maxRetries: number = 3, baseDelay: number = 1000) {
  const [retryCount, setRetryCount] = useState(0);
  const [isRetrying, setIsRetrying] = useState(false);
  
  const retry = useCallback(async <T>(operation: () => Promise<T>): Promise<T> => {
    let lastError: Error;
    
    for (let attempt = 0; attempt <= maxRetries; attempt++) {
      try {
        setRetryCount(attempt);
        
        if (attempt > 0) {
          setIsRetrying(true);
          const delay = baseDelay * Math.pow(2, attempt - 1);
          await new Promise(resolve => setTimeout(resolve, delay));
        }
        
        const result = await operation();
        setIsRetrying(false);
        setRetryCount(0);
        return result;
      } catch (error) {
        lastError = error instanceof Error ? error : new Error('Unknown error');
        
        if (attempt === maxRetries) {
          setIsRetrying(false);
          throw lastError;
        }
      }
    }
    
    throw lastError!;
  }, [maxRetries, baseDelay]);
  
  const reset = useCallback(() => {
    setRetryCount(0);
    setIsRetrying(false);
  }, []);
  
  return {
    retry,
    retryCount,
    isRetrying,
    reset,
    canRetry: retryCount < maxRetries
  };
}

/**
 * Hook for debouncing values (useful for search inputs)
 */
export function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);
  
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);
    
    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);
  
  return debouncedValue;
}

/**
 * Hook for managing local storage with error handling
 */
export function useLocalStorage<T>(key: string, initialValue: T) {
  const [storedValue, setStoredValue] = useState<T>(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.warn(`Error reading localStorage key "${key}":`, error);
      return initialValue;
    }
  });
  
  const setValue = useCallback((value: T | ((val: T) => T)) => {
    try {
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      setStoredValue(valueToStore);
      window.localStorage.setItem(key, JSON.stringify(valueToStore));
    } catch (error) {
      console.warn(`Error setting localStorage key "${key}":`, error);
    }
  }, [key, storedValue]);
  
  const removeValue = useCallback(() => {
    try {
      window.localStorage.removeItem(key);
      setStoredValue(initialValue);
    } catch (error) {
      console.warn(`Error removing localStorage key "${key}":`, error);
    }
  }, [key, initialValue]);
  
  return [storedValue, setValue, removeValue] as const;
}