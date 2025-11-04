import React from 'react';
import { Product } from '../../types';
import { Card, CardContent } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { formatINR } from '../../utils/currency';

interface SimilarProductsCarouselProps {
  products: Product[];
  onProductClick: (id: string) => void;
}

export function SimilarProductsCarousel({ 
  products, 
  onProductClick 
}: SimilarProductsCarouselProps) {
  if (products.length === 0) {
    return null;
  }

  return (
    <div className="space-y-4">
      <h3 className="text-xl font-semibold text-neutral-900">
        Similar Sustainable Alternatives
      </h3>
      
      <div className="flex space-x-4 overflow-x-auto pb-4 scrollbar-hide">
        {products.map((product) => (
          <Card 
            key={product.id}
            className="flex-shrink-0 w-64 hover:shadow-lg transition-shadow cursor-pointer group"
            onClick={() => onProductClick(product.id)}
          >
            <div className="aspect-square overflow-hidden rounded-t-lg">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
              />
            </div>
            
            <CardContent className="p-4">
              <div className="space-y-2">
                <h4 className="font-semibold text-base text-neutral-900 line-clamp-2">
                  {product.name}
                </h4>
                
                <div className="flex items-center justify-between">
                  <span className="text-lg font-bold text-primary-600">
                    {formatINR(product.price)}
                  </span>
                  <div className="flex items-center space-x-1">
                    <div className="w-8 h-1.5 bg-gray-200 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-primary-600 rounded-full"
                        style={{ width: `${product.sustainabilityScore}%` }}
                      />
                    </div>
                    <span className="text-xs font-medium text-primary-600">
                      {product.sustainabilityScore}
                    </span>
                  </div>
                </div>
                
                <div className="flex flex-wrap gap-1">
                  {product.ecoTags.slice(0, 2).map((tag) => (
                    <Badge
                      key={tag.id}
                      variant="secondary"
                      className="text-xs"
                      style={{ 
                        backgroundColor: `${tag.color}20`,
                        color: tag.color,
                        borderColor: `${tag.color}40`
                      }}
                    >
                      {tag.name}
                    </Badge>
                  ))}
                  {product.ecoTags.length > 2 && (
                    <Badge variant="outline" className="text-xs">
                      +{product.ecoTags.length - 2}
                    </Badge>
                  )}
                </div>
                
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="w-full mt-2"
                  onClick={(e) => {
                    e.stopPropagation();
                    onProductClick(product.id);
                  }}
                >
                  View Details
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}