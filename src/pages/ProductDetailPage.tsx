import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useProducts } from '../hooks';
import { 
  SustainabilityMeter, 
  EnvironmentalImpactStats, 
  SimilarProductsCarousel,
  ProductImageGallery 
} from '../components/product';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import { formatINR } from '../utils/currency';

export function ProductDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { getProductById, getSimilarProducts, isLoading, error } = useProducts();

  // Find the product by ID using the hook
  const product = id ? getProductById(id) : undefined;

  // Get similar products using the hook
  const similarProducts = id ? getSimilarProducts(id) : [];

  // Show loading state
  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto mb-4"></div>
          <p className="text-neutral-600">Loading product details...</p>
        </div>
      </div>
    );
  }

  // Show error state
  if (error) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-neutral-900 mb-4">
            Error Loading Product
          </h1>
          <p className="text-neutral-600 mb-6">
            {error}
          </p>
          <Button onClick={() => navigate('/products')}>
            Back to Products
          </Button>
        </div>
      </div>
    );
  }

  // If product not found, show error state
  if (!product) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-neutral-900 mb-4">
            Product Not Found
          </h1>
          <p className="text-neutral-600 mb-6">
            The product you're looking for doesn't exist.
          </p>
          <Button onClick={() => navigate('/products')}>
            Back to Products
          </Button>
        </div>
      </div>
    );
  }

  // Prepare images array
  const productImages = product.images && product.images.length > 0 
    ? product.images 
    : [product.image];

  const handleSimilarProductClick = (productId: string) => {
    navigate(`/products/${productId}`);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="container mx-auto px-4 py-8"
    >
      {/* Breadcrumb */}
      <nav className="mb-6">
        <div className="flex items-center space-x-2 text-sm text-neutral-600">
          <button 
            onClick={() => navigate('/')}
            className="hover:text-primary-600 transition-colors"
          >
            Home
          </button>
          <span>/</span>
          <button 
            onClick={() => navigate('/products')}
            className="hover:text-primary-600 transition-colors"
          >
            Products
          </button>
          <span>/</span>
          <span className="text-neutral-900">{product.name}</span>
        </div>
      </nav>

      {/* Main Product Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
        {/* Product Images */}
        <div>
          <ProductImageGallery 
            images={productImages} 
            productName={product.name} 
          />
        </div>

        {/* Product Information */}
        <div className="space-y-6">
          <div>
            <div className="flex items-center space-x-2 mb-2">
              <Badge variant="outline" className="text-xs">
                {product.category}
              </Badge>
              <Badge variant="outline" className="text-xs">
                {product.brand}
              </Badge>
            </div>
            <h1 className="text-3xl font-bold text-neutral-900 mb-4">
              {product.name}
            </h1>
            <p className="text-lg text-neutral-600 mb-6">
              {product.description}
            </p>
          </div>

          {/* Price and Eco Tags */}
          <div className="space-y-4">
            <div className="text-3xl font-bold text-primary-600">
              {formatINR(product.price)}
            </div>
            
            <div className="flex flex-wrap gap-2">
              {product.ecoTags.map((tag) => (
                <Badge
                  key={tag.id}
                  variant="secondary"
                  className="text-sm px-3 py-1"
                  style={{ 
                    backgroundColor: `${tag.color}20`,
                    color: tag.color,
                    borderColor: `${tag.color}40`
                  }}
                >
                  {tag.name}
                </Badge>
              ))}
            </div>
          </div>

          {/* Sustainability Meter */}
          <div className="bg-white p-6 rounded-lg border">
            <SustainabilityMeter 
              score={product.sustainabilityScore} 
              size="lg" 
            />
          </div>

          {/* Ingredients (if available) */}
          {product.ingredients && product.ingredients.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Ingredients</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="list-disc list-inside space-y-1">
                  {product.ingredients.map((ingredient, index) => (
                    <li key={index} className="text-neutral-700">
                      {ingredient}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          )}
        </div>
      </div>

      {/* Environmental Impact Stats */}
      <div className="mb-12">
        <EnvironmentalImpactStats impact={product.environmentalImpact} />
      </div>

      {/* Similar Products */}
      {similarProducts.length > 0 && (
        <div className="mb-8">
          <SimilarProductsCarousel 
            products={similarProducts}
            onProductClick={handleSimilarProductClick}
          />
        </div>
      )}

      {/* Back to Products Button */}
      <div className="text-center">
        <Button 
          variant="outline" 
          onClick={() => navigate('/products')}
          className="px-8"
        >
          Back to All Products
        </Button>
      </div>
    </motion.div>
  );
}