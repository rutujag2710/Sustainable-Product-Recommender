/**
 * Utility to update existing products with real sustainability calculations
 */

import { products } from '../data/products';
import { SustainabilityService } from '../services/sustainabilityService';
import { Product } from '../types';

/**
 * Update all products with real sustainability calculations
 */
export function updateProductsWithRealSustainability(): Product[] {
  return products.map(product => {
    // Calculate real sustainability metrics
    const realMetrics = SustainabilityService.calculateProductSustainability(product.id);
    
    return {
      ...product,
      sustainabilityScore: realMetrics.sustainabilityScore,
      environmentalImpact: {
        co2Emissions: realMetrics.co2Emissions,
        recyclablePercentage: realMetrics.recyclablePercentage,
        organicPercentage: product.environmentalImpact.organicPercentage, // Keep original for now
        waterUsage: realMetrics.waterUsage,
        packaging: product.environmentalImpact.packaging,
      }
    };
  });
}

/**
 * Get detailed sustainability insights for a product
 */
export function getProductSustainabilityDetails(productId: string) {
  const metrics = SustainabilityService.calculateProductSustainability(productId);
  const insights = SustainabilityService.getSustainabilityInsights(productId);
  
  return {
    metrics,
    insights,
    breakdown: {
      carbonFootprint: {
        value: metrics.co2Emissions,
        rating: metrics.co2Emissions < 1 ? 'Excellent' : 
                metrics.co2Emissions < 3 ? 'Good' : 
                metrics.co2Emissions < 5 ? 'Fair' : 'Poor',
        description: `This product generates ${metrics.co2Emissions}kg of CO2 equivalent emissions throughout its lifecycle.`
      },
      waterUsage: {
        value: metrics.waterUsage,
        rating: metrics.waterUsage < 10 ? 'Excellent' : 
                metrics.waterUsage < 50 ? 'Good' : 
                metrics.waterUsage < 100 ? 'Fair' : 'Poor',
        description: `Production requires ${metrics.waterUsage} liters of water.`
      },
      circularity: {
        value: metrics.circularityScore,
        rating: metrics.circularityScore > 80 ? 'Excellent' : 
                metrics.circularityScore > 60 ? 'Good' : 
                metrics.circularityScore > 40 ? 'Fair' : 'Poor',
        description: `Circularity score of ${metrics.circularityScore}/100 indicates how well this product fits into a circular economy.`
      },
      socialImpact: {
        value: metrics.socialImpactScore,
        rating: metrics.socialImpactScore > 80 ? 'Excellent' : 
                metrics.socialImpactScore > 60 ? 'Good' : 
                metrics.socialImpactScore > 40 ? 'Fair' : 'Poor',
        description: `Social impact score considers fair trade, labor practices, and community benefits.`
      }
    }
  };
}