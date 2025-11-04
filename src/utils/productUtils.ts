import { Product, FilterState, SortOption } from '../types';

/**
 * Filter products based on the provided filter state
 */
export const filterProducts = (products: Product[], filters: FilterState): Product[] => {
  return products.filter(product => {
    // Filter by categories
    if (filters.categories.length > 0 && !filters.categories.includes(product.category)) {
      return false;
    }

    // Filter by sustainability rating range
    if (product.sustainabilityScore < filters.minRating || product.sustainabilityScore > filters.maxRating) {
      return false;
    }

    // Filter by brands
    if (filters.brands.length > 0 && !filters.brands.includes(product.brand)) {
      return false;
    }

    // Filter by eco tags
    if (filters.ecoTags.length > 0) {
      const productTagIds = product.ecoTags.map(tag => tag.id);
      const hasMatchingTag = filters.ecoTags.some(tagId => productTagIds.includes(tagId));
      if (!hasMatchingTag) {
        return false;
      }
    }

    return true;
  });
};

/**
 * Sort products based on the provided sort option
 */
export const sortProducts = (products: Product[], sortOption: SortOption): Product[] => {
  const sortedProducts = [...products];

  switch (sortOption.value) {
    case 'sustainability':
      sortedProducts.sort((a, b) => {
        const comparison = a.sustainabilityScore - b.sustainabilityScore;
        return sortOption.direction === 'asc' ? comparison : -comparison;
      });
      break;

    case 'price':
      sortedProducts.sort((a, b) => {
        const comparison = a.price - b.price;
        return sortOption.direction === 'asc' ? comparison : -comparison;
      });
      break;

    case 'name':
      sortedProducts.sort((a, b) => {
        const comparison = a.name.localeCompare(b.name);
        return sortOption.direction === 'asc' ? comparison : -comparison;
      });
      break;

    case 'popularity':
      // For dummy data, we'll sort by sustainability score as a proxy for popularity
      sortedProducts.sort((a, b) => {
        const comparison = a.sustainabilityScore - b.sustainabilityScore;
        return sortOption.direction === 'asc' ? comparison : -comparison;
      });
      break;

    default:
      // No sorting applied
      break;
  }

  return sortedProducts;
};

/**
 * Search products by name, description, or category
 */
export const searchProducts = (products: Product[], query: string): Product[] => {
  if (!query.trim()) {
    return products;
  }

  const searchTerm = query.toLowerCase().trim();
  
  return products.filter(product => {
    return (
      product.name.toLowerCase().includes(searchTerm) ||
      product.description.toLowerCase().includes(searchTerm) ||
      product.category.toLowerCase().includes(searchTerm) ||
      product.brand.toLowerCase().includes(searchTerm) ||
      product.ecoTags.some(tag => tag.name.toLowerCase().includes(searchTerm))
    );
  });
};

/**
 * Get products by IDs (useful for similar products)
 */
export const getProductsByIds = (products: Product[], ids: string[]): Product[] => {
  return products.filter(product => ids.includes(product.id));
};

/**
 * Get unique values from products for filter options
 */
export const getUniqueCategories = (products: Product[]): string[] => {
  return [...new Set(products.map(product => product.category))].sort();
};

export const getUniqueBrands = (products: Product[]): string[] => {
  return [...new Set(products.map(product => product.brand))].sort();
};

export const getUniqueEcoTags = (products: Product[]): { id: string; name: string; color: string }[] => {
  const tagMap = new Map();
  
  products.forEach(product => {
    product.ecoTags.forEach(tag => {
      if (!tagMap.has(tag.id)) {
        tagMap.set(tag.id, tag);
      }
    });
  });
  
  return Array.from(tagMap.values()).sort((a, b) => a.name.localeCompare(b.name));
};

/**
 * Get sustainability score statistics
 */
export const getSustainabilityStats = (products: Product[]) => {
  if (products.length === 0) {
    return { min: 0, max: 100, average: 0 };
  }

  const scores = products.map(product => product.sustainabilityScore);
  const min = Math.min(...scores);
  const max = Math.max(...scores);
  const average = Math.round(scores.reduce((sum, score) => sum + score, 0) / scores.length);

  return { min, max, average };
};

/**
 * Create default filter state
 */
export const createDefaultFilterState = (): FilterState => ({
  categories: [],
  minRating: 0,
  maxRating: 100,
  brands: [],
  ecoTags: []
});

/**
 * Available sort options
 */
export const sortOptions: SortOption[] = [
  { value: 'sustainability', label: 'Sustainability Score', direction: 'desc' },
  { value: 'sustainability-asc', label: 'Sustainability Score (Low to High)', direction: 'asc' },
  { value: 'price', label: 'Price (Low to High)', direction: 'asc' },
  { value: 'price-desc', label: 'Price (High to Low)', direction: 'desc' },
  { value: 'name', label: 'Name (A-Z)', direction: 'asc' },
  { value: 'name-desc', label: 'Name (Z-A)', direction: 'desc' },
  { value: 'popularity', label: 'Most Popular', direction: 'desc' }
];