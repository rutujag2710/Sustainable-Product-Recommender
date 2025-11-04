import React from 'react';
import { motion } from 'framer-motion';
import { Search, Package, Wifi, AlertCircle, Leaf } from 'lucide-react';
import { Button } from './button';
import { cn } from '@/lib/utils';

interface EmptyStateProps {
  className?: string;
  children?: React.ReactNode;
}

function EmptyStateContainer({ className, children }: EmptyStateProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className={cn(
        'flex flex-col items-center justify-center py-12 px-6 text-center',
        className
      )}
    >
      {children}
    </motion.div>
  );
}

interface EmptyStateIconProps {
  icon: React.ReactNode;
  className?: string;
}

function EmptyStateIcon({ icon, className }: EmptyStateIconProps) {
  return (
    <motion.div
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ duration: 0.5, delay: 0.1 }}
      className={cn(
        'w-16 h-16 bg-neutral-100 rounded-full flex items-center justify-center mb-4',
        className
      )}
    >
      {icon}
    </motion.div>
  );
}

// No Search Results
export function NoSearchResults({ 
  query, 
  onClearSearch,
  onBrowseAll 
}: { 
  query?: string;
  onClearSearch?: () => void;
  onBrowseAll?: () => void;
}) {
  return (
    <EmptyStateContainer>
      <EmptyStateIcon 
        icon={<Search className="w-8 h-8 text-neutral-400" />}
        className="bg-blue-50"
      />
      <h3 className="text-xl font-semibold text-neutral-900 mb-2">
        No products found
      </h3>
      <p className="text-neutral-600 mb-6 max-w-md">
        {query 
          ? `We couldn't find any sustainable products matching "${query}". Try adjusting your search or browse our full collection.`
          : "We couldn't find any products matching your current filters. Try adjusting your criteria."
        }
      </p>
      <div className="flex flex-col sm:flex-row gap-3">
        {onClearSearch && (
          <Button variant="outline" onClick={onClearSearch}>
            Clear Search
          </Button>
        )}
        {onBrowseAll && (
          <Button onClick={onBrowseAll}>
            Browse All Products
          </Button>
        )}
      </div>
    </EmptyStateContainer>
  );
}

// No Products Available
export function NoProductsAvailable({ onRefresh }: { onRefresh?: () => void }) {
  return (
    <EmptyStateContainer>
      <EmptyStateIcon 
        icon={<Package className="w-8 h-8 text-neutral-400" />}
        className="bg-green-50"
      />
      <h3 className="text-xl font-semibold text-neutral-900 mb-2">
        No products available
      </h3>
      <p className="text-neutral-600 mb-6 max-w-md">
        We're currently updating our sustainable product catalog. Please check back soon for eco-friendly alternatives.
      </p>
      {onRefresh && (
        <Button onClick={onRefresh}>
          Refresh
        </Button>
      )}
    </EmptyStateContainer>
  );
}

// Network Error State
export function NetworkError({ onRetry }: { onRetry?: () => void }) {
  return (
    <EmptyStateContainer>
      <EmptyStateIcon 
        icon={<Wifi className="w-8 h-8 text-red-500" />}
        className="bg-red-50"
      />
      <h3 className="text-xl font-semibold text-neutral-900 mb-2">
        Connection problem
      </h3>
      <p className="text-neutral-600 mb-6 max-w-md">
        We're having trouble connecting to our servers. Please check your internet connection and try again.
      </p>
      {onRetry && (
        <Button onClick={onRetry}>
          Try Again
        </Button>
      )}
    </EmptyStateContainer>
  );
}

// Generic Error State
export function ErrorState({ 
  title = "Something went wrong",
  message,
  onRetry 
}: { 
  title?: string;
  message: string;
  onRetry?: () => void;
}) {
  return (
    <EmptyStateContainer>
      <EmptyStateIcon 
        icon={<AlertCircle className="w-8 h-8 text-red-500" />}
        className="bg-red-50"
      />
      <h3 className="text-xl font-semibold text-neutral-900 mb-2">
        {title}
      </h3>
      <p className="text-neutral-600 mb-6 max-w-md">
        {message}
      </p>
      {onRetry && (
        <Button onClick={onRetry}>
          Try Again
        </Button>
      )}
    </EmptyStateContainer>
  );
}

// Welcome State (for first-time users)
export function WelcomeState({ 
  onGetStarted 
}: { 
  onGetStarted?: () => void;
}) {
  return (
    <EmptyStateContainer>
      <EmptyStateIcon 
        icon={<Leaf className="w-8 h-8 text-primary-600" />}
        className="bg-primary-50"
      />
      <h3 className="text-xl font-semibold text-neutral-900 mb-2">
        Welcome to Sustainable Products
      </h3>
      <p className="text-neutral-600 mb-6 max-w-md">
        Discover eco-friendly alternatives to everyday products. Start your journey towards a more sustainable lifestyle.
      </p>
      {onGetStarted && (
        <Button onClick={onGetStarted}>
          Get Started
        </Button>
      )}
    </EmptyStateContainer>
  );
}

// Loading State with Custom Message
export function LoadingState({ 
  message = "Loading...",
  className 
}: { 
  message?: string;
  className?: string;
}) {
  return (
    <EmptyStateContainer className={className}>
      <motion.div
        className="w-12 h-12 border-4 border-primary-200 border-t-primary-600 rounded-full mb-4"
        animate={{ rotate: 360 }}
        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
      />
      <p className="text-neutral-600 text-lg">{message}</p>
    </EmptyStateContainer>
  );
}

// Maintenance State
export function MaintenanceState() {
  return (
    <EmptyStateContainer>
      <EmptyStateIcon 
        icon={<AlertCircle className="w-8 h-8 text-yellow-500" />}
        className="bg-yellow-50"
      />
      <h3 className="text-xl font-semibold text-neutral-900 mb-2">
        Under Maintenance
      </h3>
      <p className="text-neutral-600 mb-6 max-w-md">
        We're currently performing scheduled maintenance to improve your experience. Please check back in a few minutes.
      </p>
    </EmptyStateContainer>
  );
}