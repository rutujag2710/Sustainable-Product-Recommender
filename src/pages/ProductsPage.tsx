import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { useProducts, useSearch, useFilters, useSorting, usePagination } from '../hooks';
import { ProductGrid, FilterSidebar, SortDropdown } from '../components/product';

export function ProductsPage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  // Use custom hooks for state management
  const { products: displayedProducts, isLoading, totalResults } = useProducts();
  const { searchQuery, setSearchQuery } = useSearch();
  const { filters, resetFilters, setFilters } = useFilters();
  const { sortOption, setSortOption } = useSorting();
  const { currentPage, totalPages, goToPage, hasNextPage, hasPreviousPage } = usePagination();

  // Get search query from URL params and sync with state
  const urlSearchQuery = searchParams.get('q') || '';

  useEffect(() => {
    if (urlSearchQuery !== searchQuery) {
      setSearchQuery(urlSearchQuery);
    }
  }, [urlSearchQuery, searchQuery, setSearchQuery]);

  // Handle filter changes
  const handleFilterChange = (newFilters: typeof filters) => {
    setFilters(newFilters);
  };

  // Handle clearing filters
  const handleClearFilters = () => {
    resetFilters();
  };

  // Handle sort changes
  const handleSortChange = (newSortOption: typeof sortOption) => {
    setSortOption(newSortOption);
  };

  // Handle product detail navigation
  const handleViewDetails = (productId: string) => {
    navigate(`/products/${productId}`);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.6,
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: "easeOut"
      }
    }
  };

  return (
    <motion.div
      className="container mx-auto px-4 py-8"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      exit={{ opacity: 0, y: -20, transition: { duration: 0.3 } }}
    >
      {/* Header */}
      <motion.div className="mb-8" variants={itemVariants}>
        <h1 className="text-3xl font-bold text-neutral-900 mb-2">
          Sustainable Products
        </h1>
        {searchQuery && (
          <motion.p
            className="text-neutral-600"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: 0.2 }}
          >
            Showing results for "{searchQuery}" ({totalResults} products found)
          </motion.p>
        )}
      </motion.div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Filter Sidebar */}
        <motion.div
          className="lg:w-64 flex-shrink-0"
          variants={itemVariants}
        >
          <FilterSidebar
            filters={filters}
            onFilterChange={handleFilterChange}
            onClearFilters={handleClearFilters}
          />
        </motion.div>

        {/* Main Content */}
        <motion.div className="flex-1" variants={itemVariants}>
          {/* Sort and Results Count */}
          <motion.div
            className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 gap-4"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.3 }}
          >
            <p className="text-neutral-600">
              {totalResults} product{totalResults !== 1 ? 's' : ''} found
              {totalPages > 1 && (
                <span className="ml-2">
                  (Page {currentPage} of {totalPages})
                </span>
              )}
            </p>
            <SortDropdown
              currentSort={sortOption}
              onSortChange={handleSortChange}
            />
          </motion.div>

          {/* Product Grid */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <ProductGrid
              products={displayedProducts}
              loading={isLoading}
              onViewDetails={handleViewDetails}
            />

            {/* Pagination */}
            {totalPages > 1 && (
              <motion.div
                className="flex justify-center items-center mt-8 space-x-2"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.5 }}
              >
                <button
                  onClick={() => goToPage(currentPage - 1)}
                  disabled={!hasPreviousPage || isLoading}
                  className="px-4 py-2 text-sm font-medium text-neutral-600 bg-white border border-neutral-300 rounded-md hover:bg-neutral-50 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Previous
                </button>

                {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                  const pageNum = Math.max(1, Math.min(totalPages - 4, currentPage - 2)) + i;
                  return (
                    <button
                      key={pageNum}
                      onClick={() => goToPage(pageNum)}
                      disabled={isLoading}
                      className={`px-4 py-2 text-sm font-medium rounded-md ${pageNum === currentPage
                        ? 'bg-primary-600 text-white'
                        : 'text-neutral-600 bg-white border border-neutral-300 hover:bg-neutral-50'
                        } disabled:opacity-50 disabled:cursor-not-allowed`}
                    >
                      {pageNum}
                    </button>
                  );
                })}

                <button
                  onClick={() => goToPage(currentPage + 1)}
                  disabled={!hasNextPage || isLoading}
                  className="px-4 py-2 text-sm font-medium text-neutral-600 bg-white border border-neutral-300 rounded-md hover:bg-neutral-50 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Next
                </button>
              </motion.div>
            )}
          </motion.div>
        </motion.div>
      </div>
    </motion.div>
  );
}