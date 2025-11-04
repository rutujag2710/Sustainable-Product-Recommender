/**
 * Demonstration of Real Sustainability Calculations
 * Run this to see how the calculations work with real data
 */

import { SustainabilityService } from '../services/sustainabilityService';
import { calculateSustainabilityMetrics, ProductLifecycleData } from '../utils/sustainabilityCalculator';

// Example: Calculate sustainability for a bamboo toothbrush
export function demonstrateBambooToothbrush() {
  console.log('🦷 BAMBOO TOOTHBRUSH SUSTAINABILITY ANALYSIS');
  console.log('='.repeat(50));
  
  const bambooToothbrushData: ProductLifecycleData = {
    materials: [
      { material: 'bamboo-fiber', percentage: 80, weight: 0.02 }, // 20g bamboo handle
      { material: 'natural-rubber', percentage: 20, weight: 0.005 }, // 5g bristles
    ],
    manufacturing: 'simple-assembly',
    transportation: 'regional', // Made in India, sold regionally
    packaging: 'compostable',
    certifications: ['organic', 'biodegradable', 'cruelty-free'],
    lifespan: 0.25, // 3 months typical usage
    recyclability: 95, // Handle is compostable, bristles recyclable
    repairability: 10, // Not repairable, but replaceable
  };

  const metrics = calculateSustainabilityMetrics(bambooToothbrushData);
  
  console.log('📊 CALCULATED METRICS:');
  console.log(`• CO₂ Emissions: ${metrics.co2Emissions} kg CO₂ equivalent`);
  console.log(`• Water Usage: ${metrics.waterUsage} liters`);
  console.log(`• Sustainability Score: ${metrics.sustainabilityScore}/100`);
  console.log(`• Carbon Intensity: ${metrics.carbonIntensity} kg CO₂ per kg product`);
  console.log(`• Circularity Score: ${metrics.circularityScore}/100`);
  console.log(`• Social Impact Score: ${metrics.socialImpactScore}/100`);
  
  console.log('\n🔍 BREAKDOWN:');
  console.log('Material Impact:');
  console.log(`  - Bamboo (20g): ${(0.02 * 1.2).toFixed(3)} kg CO₂`);
  console.log(`  - Natural bristles (5g): ${(0.005 * 1.4).toFixed(3)} kg CO₂`);
  console.log('Manufacturing: Simple assembly (+0.1 kg CO₂)');
  console.log('Transportation: Regional (+transport emissions)');
  console.log('Packaging: Compostable (minimal impact)');
  
  return metrics;
}

// Example: Compare conventional vs sustainable products
export function compareConventionalVsSustainable() {
  console.log('\n🆚 CONVENTIONAL VS SUSTAINABLE COMPARISON');
  console.log('='.repeat(50));
  
  // Conventional plastic toothbrush
  const conventionalToothbrush: ProductLifecycleData = {
    materials: [
      { material: 'conventional-plastic', percentage: 90, weight: 0.025 },
      { material: 'conventional-plastic', percentage: 10, weight: 0.003 }, // Nylon bristles
    ],
    manufacturing: 'basic-manufacturing',
    transportation: 'international', // Made in China, shipped globally
    packaging: 'plastic-heavy',
    certifications: [], // No certifications
    lifespan: 0.25, // Same 3 months
    recyclability: 20, // Difficult to recycle
    repairability: 0, // Not repairable
  };

  const conventionalMetrics = calculateSustainabilityMetrics(conventionalToothbrush);
  const sustainableMetrics = demonstrateBambooToothbrush();
  
  console.log('\n📈 COMPARISON RESULTS:');
  console.log('Metric                 | Conventional | Sustainable | Improvement');
  console.log('-'.repeat(65));
  console.log(`CO₂ Emissions (kg)     | ${conventionalMetrics.co2Emissions.toFixed(2).padStart(11)} | ${sustainableMetrics.co2Emissions.toFixed(2).padStart(10)} | ${((conventionalMetrics.co2Emissions - sustainableMetrics.co2Emissions) / conventionalMetrics.co2Emissions * 100).toFixed(1)}% less`);
  console.log(`Water Usage (L)        | ${conventionalMetrics.waterUsage.toFixed(1).padStart(11)} | ${sustainableMetrics.waterUsage.toFixed(1).padStart(10)} | ${((conventionalMetrics.waterUsage - sustainableMetrics.waterUsage) / conventionalMetrics.waterUsage * 100).toFixed(1)}% less`);
  console.log(`Sustainability Score   | ${conventionalMetrics.sustainabilityScore.toString().padStart(11)} | ${sustainableMetrics.sustainabilityScore.toString().padStart(10)} | ${sustainableMetrics.sustainabilityScore - conventionalMetrics.sustainabilityScore} points higher`);
  console.log(`Recyclability (%)      | ${conventionalMetrics.recyclablePercentage.toString().padStart(11)} | ${sustainableMetrics.recyclablePercentage.toString().padStart(10)} | ${sustainableMetrics.recyclablePercentage - conventionalMetrics.recyclablePercentage} points higher`);
}

// Example: Calculate user's total impact
export function calculateUserImpactDemo() {
  console.log('\n👤 USER IMPACT CALCULATION');
  console.log('='.repeat(50));
  
  // Simulate a user who bought 5 sustainable products
  const userPurchases = ['1', '2', '3', '4', '5']; // Product IDs
  const userImpact = SustainabilityService.calculateUserImpact(userPurchases);
  
  console.log('🌱 YOUR SUSTAINABILITY IMPACT:');
  console.log(`• CO₂ Saved: ${userImpact.totalCO2Saved} kg CO₂ equivalent`);
  console.log(`• Water Saved: ${userImpact.totalWaterSaved} liters`);
  console.log(`• Overall Rating: ${userImpact.sustainabilityRating}`);
  
  console.log('\n🌍 REAL-WORLD EQUIVALENT:');
  console.log(`• CO₂ saved = ${(userImpact.totalCO2Saved / 2.3).toFixed(1)} km of car driving avoided`);
  console.log(`• Water saved = ${(userImpact.totalWaterSaved / 150).toFixed(1)} average showers`);
  
  return userImpact;
}

// Run all demonstrations
export function runFullDemo() {
  console.log('🌱 SUSTAINABILITY CALCULATOR DEMONSTRATION');
  console.log('='.repeat(60));
  
  demonstrateBambooToothbrush();
  compareConventionalVsSustainable();
  calculateUserImpactDemo();
  
  console.log('\n✅ DEMO COMPLETE!');
  console.log('This demonstrates how real sustainability calculations work.');
  console.log('In production, this data would come from:');
  console.log('• Material databases (Ecoinvent, EPA)');
  console.log('• Certification APIs (USDA Organic, Fair Trade)');
  console.log('• Supply chain tracking (blockchain)');
  console.log('• User behavior analytics');
}