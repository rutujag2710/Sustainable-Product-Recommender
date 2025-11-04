// Advanced utility functions for preloading and performance optimization

// Image preloading with WebP support and fallbacks
export function preloadImage(src: string, options: { 
  priority?: boolean;
  sizes?: string;
  webpFallback?: boolean;
} = {}): Promise<void> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    
    // Set loading priority
    if (options.priority) {
      img.loading = 'eager';
      img.fetchPriority = 'high';
    } else {
      img.loading = 'lazy';
    }
    
    // Set sizes for responsive images
    if (options.sizes) {
      img.sizes = options.sizes;
    }
    
    img.onload = () => resolve();
    img.onerror = () => {
      // Try WebP fallback if enabled
      if (options.webpFallback && src.includes('.webp')) {
        const fallbackSrc = src.replace('.webp', '.jpg');
        preloadImage(fallbackSrc, { ...options, webpFallback: false })
          .then(resolve)
          .catch(reject);
      } else {
        reject(new Error(`Failed to load image: ${src}`));
      }
    };
    
    img.src = src;
  });
}

export function preloadImages(sources: string[], options?: { 
  priority?: boolean;
  batchSize?: number;
}): Promise<void[]> {
  const batchSize = options?.batchSize || 3;
  const batches: string[][] = [];
  
  // Split into batches to avoid overwhelming the browser
  for (let i = 0; i < sources.length; i += batchSize) {
    batches.push(sources.slice(i, i + batchSize));
  }
  
  // Process batches sequentially
  return batches.reduce(async (promise, batch) => {
    const results = await promise;
    const batchResults = await Promise.allSettled(
      batch.map(src => preloadImage(src, { priority: options?.priority }))
    );
    return [...results, ...batchResults.map(() => undefined)];
  }, Promise.resolve([] as void[]));
}

// Route preloading is disabled - no lazy loading
export function preloadRoute(): void {
  // No-op since we're not using lazy loading
  return;
}

// Smart critical resource preloading
export function preloadCriticalImages(products: any[], viewport: {
  width: number;
  height: number;
} = { width: window.innerWidth, height: window.innerHeight }): void {
  // Calculate how many images are likely visible
  const estimatedVisibleItems = Math.ceil((viewport.width / 300) * (viewport.height / 400));
  const criticalCount = Math.min(estimatedVisibleItems + 2, 6); // Add buffer
  
  const criticalImages = products
    .slice(0, criticalCount)
    .map(product => product.image)
    .filter(Boolean);
  
  preloadImages(criticalImages, { priority: true, batchSize: 2 }).catch(() => {
    // Ignore preload errors
  });
}

// Enhanced Intersection Observer with performance optimizations
export function createProgressiveLoader(
  callback: (entries: IntersectionObserverEntry[]) => void,
  options: IntersectionObserverInit & {
    throttle?: number;
    rootMargin?: string;
  } = {}
): IntersectionObserver {
  const defaultOptions: IntersectionObserverInit = {
    rootMargin: options.rootMargin || '50px',
    threshold: [0, 0.1, 0.5, 1],
    ...options
  };

  // Throttle callback for better performance
  let timeoutId: number;
  const throttledCallback = (entries: IntersectionObserverEntry[]) => {
    if (timeoutId) clearTimeout(timeoutId);
    timeoutId = window.setTimeout(() => callback(entries), options.throttle || 100);
  };

  return new IntersectionObserver(throttledCallback, defaultOptions);
}

// Advanced resource hints with connection optimization
export function addResourceHints(): void {
  const head = document.head;
  
  // DNS prefetch for external resources
  const externalDomains = [
    '//fonts.googleapis.com',
    '//fonts.gstatic.com',
    '//cdn.jsdelivr.net'
  ];
  
  externalDomains.forEach(domain => {
    const dnsPrefetch = document.createElement('link');
    dnsPrefetch.rel = 'dns-prefetch';
    dnsPrefetch.href = domain;
    head.appendChild(dnsPrefetch);
  });
  
  // Preconnect to critical origins
  const preconnect = document.createElement('link');
  preconnect.rel = 'preconnect';
  preconnect.href = 'https://fonts.gstatic.com';
  preconnect.crossOrigin = 'anonymous';
  head.appendChild(preconnect);
  
  // Prefetch critical routes
  const criticalRoutes = ['/products', '/about'];
  criticalRoutes.forEach(route => {
    const prefetch = document.createElement('link');
    prefetch.rel = 'prefetch';
    prefetch.href = route;
    head.appendChild(prefetch);
  });
}

// Performance monitoring and optimization
export function measurePerformance(): void {
  if ('performance' in window && 'PerformanceObserver' in window) {
    // Measure Largest Contentful Paint
    const lcpObserver = new PerformanceObserver((list) => {
      const entries = list.getEntries();
      const lastEntry = entries[entries.length - 1];
      console.log('LCP:', lastEntry.startTime);
    });
    lcpObserver.observe({ entryTypes: ['largest-contentful-paint'] });
    
    // Measure First Input Delay
    const fidObserver = new PerformanceObserver((list) => {
      const entries = list.getEntries();
      entries.forEach(entry => {
        const fidEntry = entry as any; // Type assertion for FID entry
        if (fidEntry.processingStart) {
          console.log('FID:', fidEntry.processingStart - entry.startTime);
        }
      });
    });
    fidObserver.observe({ entryTypes: ['first-input'] });
    
    // Measure Cumulative Layout Shift
    const clsObserver = new PerformanceObserver((list) => {
      let clsValue = 0;
      const entries = list.getEntries();
      entries.forEach(entry => {
        const clsEntry = entry as any; // Type assertion for CLS entry
        if (!clsEntry.hadRecentInput && clsEntry.value) {
          clsValue += clsEntry.value;
        }
      });
      console.log('CLS:', clsValue);
    });
    clsObserver.observe({ entryTypes: ['layout-shift'] });
  }
}

// Memory management for large datasets
export function createVirtualizedLoader<T>(
  items: T[],
  containerHeight: number,
  itemHeight: number,
  buffer: number = 5
) {
  const visibleCount = Math.ceil(containerHeight / itemHeight);
  
  return {
    getVisibleItems: (scrollTop: number) => {
      const startIndex = Math.max(0, Math.floor(scrollTop / itemHeight) - buffer);
      const endIndex = Math.min(items.length, startIndex + visibleCount + buffer * 2);
      
      return {
        items: items.slice(startIndex, endIndex),
        startIndex,
        endIndex,
        totalHeight: items.length * itemHeight,
        offsetY: startIndex * itemHeight
      };
    }
  };
}

// Initialize comprehensive performance optimizations
export function initializePerformanceOptimizations(): void {
  // Add resource hints
  addResourceHints();
  
  // Enable passive event listeners for better scroll performance
  if ('addEventListener' in document) {
    const passiveOptions = { passive: true };
    document.addEventListener('touchstart', () => {}, passiveOptions);
    document.addEventListener('touchmove', () => {}, passiveOptions);
    document.addEventListener('wheel', () => {}, passiveOptions);
  }
  
  // Optimize font loading
  if ('fonts' in document) {
    document.fonts.ready.then(() => {
      console.log('Fonts loaded');
    });
  }
  
  // Enable performance monitoring in development
  if (import.meta.env.DEV) {
    measurePerformance();
  }
  
  // Preload critical CSS
  const criticalCSS = document.querySelector('link[rel="stylesheet"]');
  if (criticalCSS) {
    criticalCSS.setAttribute('rel', 'preload');
    criticalCSS.setAttribute('as', 'style');
    criticalCSS.setAttribute('onload', "this.onload=null;this.rel='stylesheet'");
  }
  
  // Optimize images with WebP detection
  if (supportsWebP()) {
    document.documentElement.classList.add('webp');
  }
}

// WebP support detection
function supportsWebP(): boolean {
  const canvas = document.createElement('canvas');
  canvas.width = 1;
  canvas.height = 1;
  return canvas.toDataURL('image/webp').indexOf('data:image/webp') === 0;
}

// Debounce utility for performance-sensitive operations
export function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number,
  immediate?: boolean
): (...args: Parameters<T>) => void {
  let timeout: number | undefined;
  
  return function executedFunction(...args: Parameters<T>) {
    const later = () => {
      timeout = undefined;
      if (!immediate) func(...args);
    };
    
    const callNow = immediate && !timeout;
    clearTimeout(timeout);
    timeout = window.setTimeout(later, wait);
    
    if (callNow) func(...args);
  };
}

// Throttle utility for scroll and resize events
export function throttle<T extends (...args: any[]) => any>(
  func: T,
  limit: number
): (...args: Parameters<T>) => void {
  let inThrottle: boolean;
  
  return function executedFunction(...args: Parameters<T>) {
    if (!inThrottle) {
      func(...args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  };
}