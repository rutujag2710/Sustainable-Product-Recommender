
import { motion } from 'framer-motion';
import { Product } from '../../types';
import { Card, CardContent, CardFooter } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { OptimizedImage } from '../ui/optimized-image';
import { formatINR } from '../../utils/currency';

interface ProductCardProps {
  product: Product;
  onViewDetails: (id: string) => void;
}

export function ProductCard({ product, onViewDetails }: ProductCardProps) {
  return (
    <motion.div
      whileHover={{ 
        y: -8,
        transition: { duration: 0.2, ease: "easeOut" }
      }}
      whileTap={{ scale: 0.98 }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <Card 
        className="group hover:shadow-soft-lg transition-all duration-300 bg-white border-0 shadow-soft rounded-xl overflow-hidden focus-within:ring-2 focus-within:ring-primary-500 focus-within:ring-offset-2"
        role="article"
        aria-labelledby={`product-name-${product.id}`}
        aria-describedby={`product-score-${product.id} product-tags-${product.id}`}
      >
        <div className="aspect-square overflow-hidden">
          <motion.div
            whileHover={{ scale: 1.08 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="w-full h-full"
          >
            <OptimizedImage
              src={product.image}
              alt={`${product.name} - sustainable product`}
              className="w-full h-full object-cover"
            />
          </motion.div>
        </div>
        
        <CardContent className="p-6">
          <div className="space-y-3">
            <h3 
              id={`product-name-${product.id}`}
              className="font-semibold text-lg text-neutral-900 line-clamp-2 group-hover:text-primary-700 transition-colors duration-200"
            >
              {product.name}
            </h3>
            
            <div className="flex items-center justify-between">
              <motion.span 
                className="text-2xl font-bold text-primary-600"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.2 }}
                aria-label={`Price: ${formatINR(product.price)}`}
              >
                {formatINR(product.price)}
              </motion.span>
              <div className="flex items-center space-x-2" id={`product-score-${product.id}`}>
                <div 
                  className="w-16 h-2 bg-neutral-200 rounded-full overflow-hidden"
                  role="progressbar"
                  aria-valuenow={product.sustainabilityScore}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-label={`Sustainability score: ${product.sustainabilityScore} out of 100`}
                >
                  <motion.div 
                    className="h-full bg-gradient-to-r from-primary-500 to-primary-600 rounded-full"
                    initial={{ width: 0 }}
                    animate={{ width: `${product.sustainabilityScore}%` }}
                    transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                  />
                </div>
                <span className="text-sm font-medium text-primary-600" aria-hidden="true">
                  {product.sustainabilityScore}
                </span>
              </div>
            </div>
            
            <div className="flex flex-wrap gap-1.5" id={`product-tags-${product.id}`}>
              <span className="sr-only">Eco-friendly features:</span>
              {product.ecoTags.slice(0, 3).map((tag, index) => (
                <motion.div
                  key={tag.id}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                >
                  <Badge
                    variant="secondary"
                    className="text-xs px-2 py-1 rounded-full hover:scale-105 transition-transform duration-200"
                    style={{ 
                      backgroundColor: `${tag.color}15`,
                      color: tag.color,
                      borderColor: `${tag.color}30`
                    }}
                    aria-label={`Eco tag: ${tag.name}`}
                  >
                    {tag.name}
                  </Badge>
                </motion.div>
              ))}
              {product.ecoTags.length > 3 && (
                <Badge 
                  variant="outline" 
                  className="text-xs px-2 py-1 rounded-full"
                  aria-label={`${product.ecoTags.length - 3} more eco-friendly features`}
                >
                  +{product.ecoTags.length - 3}
                </Badge>
              )}
            </div>
          </div>
        </CardContent>
        
        <CardFooter className="p-6 pt-0">
          <motion.div className="w-full">
            <Button 
              onClick={() => onViewDetails(product.id)}
              className="w-full rounded-lg hover:shadow-md transition-all duration-200 focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
              variant="outline"
              aria-describedby={`product-name-${product.id}`}
            >
              View Details
            </Button>
          </motion.div>
        </CardFooter>
      </Card>
    </motion.div>
  );
}