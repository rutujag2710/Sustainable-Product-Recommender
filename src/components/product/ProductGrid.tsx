
import { motion } from 'framer-motion';
import { Product } from '../../types';
import { ProductCard } from './ProductCard';
import { ProductGridSkeleton, NoSearchResults } from '../ui';

interface ProductGridProps {
  products: Product[];
  loading?: boolean;
  onViewDetails: (id: string) => void;
  searchQuery?: string;
  onClearSearch?: () => void;
  onBrowseAll?: () => void;
}

export function ProductGrid({ 
  products, 
  loading = false, 
  onViewDetails,
  searchQuery,
  onClearSearch,
  onBrowseAll
}: ProductGridProps) {
  if (loading) {
    return <ProductGridSkeleton count={8} />;
  }

  if (products.length === 0) {
    return (
      <NoSearchResults
        query={searchQuery}
        onClearSearch={onClearSearch}
        onBrowseAll={onBrowseAll}
      />
    );
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1
      }
    }
  };

  return (
    <motion.div 
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {products.map((product, index) => (
        <motion.div
          key={product.id}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ 
            duration: 0.5, 
            delay: index * 0.05,
            ease: "easeOut"
          }}
        >
          <ProductCard
            product={product}
            onViewDetails={onViewDetails}
          />
        </motion.div>
      ))}
    </motion.div>
  );
}