/**
 * Sustainability Calculator - Real-world methodologies for calculating environmental impact
 * Based on Life Cycle Assessment (LCA) principles and industry standards
 */

// Material carbon footprint data (kg CO2 per kg of material)
export const MATERIAL_CARBON_FOOTPRINT = {
  // Plastics
  'conventional-plastic': 3.4,
  'recycled-plastic': 1.8,
  'bioplastic': 2.1,
  
  // Textiles
  'conventional-cotton': 5.9,
  'organic-cotton': 3.8,
  'hemp': 0.7,
  'bamboo-fiber': 1.2,
  'polyester': 9.5,
  'recycled-polyester': 4.2,
  
  // Metals
  'aluminum': 11.5,
  'recycled-aluminum': 0.6,
  'steel': 2.3,
  'stainless-steel': 6.2,
  
  // Natural materials
  'wood': 0.4,
  'cork': 0.3,
  'natural-rubber': 1.4,
  'glass': 0.9,
  'recycled-glass': 0.3,
  
  // Paper & Cardboard
  'virgin-paper': 1.3,
  'recycled-paper': 0.6,
  'cardboard': 0.7,
} as const;

// Manufacturing process emissions (kg CO2 per unit)
export const MANUFACTURING_EMISSIONS = {
  'simple-assembly': 0.1,
  'basic-manufacturing': 0.5,
  'complex-manufacturing': 2.0,
  'electronics-assembly': 5.0,
  'chemical-processing': 3.5,
  'textile-processing': 1.8,
} as const;

// Transportation emissions (kg CO2 per km per kg)
export const TRANSPORT_EMISSIONS = {
  'local': 0.0001,      // <100km
  'regional': 0.0003,   // 100-500km
  'national': 0.0008,   // 500-2000km
  'international': 0.002, // >2000km
  'air-freight': 0.01,  // Air transport
} as const;

// Packaging impact multipliers
export const PACKAGING_IMPACT = {
  'minimal': 0.1,
  'standard': 0.3,
  'excessive': 0.8,
  'plastic-heavy': 1.2,
  'compostable': 0.05,
  'recycled': 0.15,
} as const;

// Water usage by material/process (liters per kg)
export const WATER_USAGE = {
  'conventional-cotton': 2700,
  'organic-cotton': 1800,
  'hemp': 300,
  'bamboo': 250,
  'polyester': 70,
  'aluminum': 1500,
  'steel': 25,
  'paper': 20,
  'plastic': 185,
} as const;

// Certification weights for sustainability scoring
export const CERTIFICATION_WEIGHTS = {
  'organic': 15,
  'fair-trade': 10,
  'carbon-neutral': 20,
  'recyclable': 8,
  'biodegradable': 12,
  'cruelty-free': 5,
  'renewable-energy': 15,
  'water-efficient': 8,
  'local-sourced': 7,
} as const;

export interface MaterialComposition {
  material: keyof typeof MATERIAL_CARBON_FOOTPRINT;
  percentage: number; // 0-100
  weight: number; // kg
}

export interface ProductLifecycleData {
  materials: MaterialComposition[];
  manufacturing: keyof typeof MANUFACTURING_EMISSIONS;
  transportation: keyof typeof TRANSPORT_EMISSIONS;
  packaging: keyof typeof PACKAGING_IMPACT;
  certifications: (keyof typeof CERTIFICATION_WEIGHTS)[];
  lifespan: number; // years
  recyclability: number; // 0-100 percentage
  repairability: number; // 0-100 percentage
  energyUsage?: number; // kWh per year (for electronics)
}

export interface SustainabilityMetrics {
  co2Emissions: number; // kg CO2 equivalent
  waterUsage: number; // liters
  recyclablePercentage: number;
  sustainabilityScore: number; // 0-100
  carbonIntensity: number; // kg CO2 per kg product
  circularityScore: number; // 0-100
  socialImpactScore: number; // 0-100
}

/**
 * Calculate CO2 emissions for a product based on its lifecycle
 */
export function calculateCO2Emissions(data: ProductLifecycleData): number {
  let totalEmissions = 0;

  // Material emissions
  data.materials.forEach(material => {
    const materialEmissions = MATERIAL_CARBON_FOOTPRINT[material.material] * material.weight;
    totalEmissions += materialEmissions;
  });

  // Manufacturing emissions
  totalEmissions += MANUFACTURING_EMISSIONS[data.manufacturing];

  // Transportation emissions (assuming average distance)
  const avgDistance = {
    'local': 50,
    'regional': 300,
    'national': 1000,
    'international': 5000,
    'air-freight': 8000,
  };
  
  const totalWeight = data.materials.reduce((sum, m) => sum + m.weight, 0);
  const transportEmissions = TRANSPORT_EMISSIONS[data.transportation] * 
                           avgDistance[data.transportation] * totalWeight;
  totalEmissions += transportEmissions;

  // Packaging emissions (percentage of total)
  totalEmissions *= (1 + PACKAGING_IMPACT[data.packaging]);

  // Energy usage during product life (for electronics)
  if (data.energyUsage) {
    // Assuming grid carbon intensity of 0.5 kg CO2/kWh (global average)
    const lifetimeEnergyEmissions = data.energyUsage * data.lifespan * 0.5;
    totalEmissions += lifetimeEnergyEmissions;
  }

  return Math.round(totalEmissions * 100) / 100;
}

/**
 * Calculate water usage for a product
 */
export function calculateWaterUsage(data: ProductLifecycleData): number {
  let totalWater = 0;

  data.materials.forEach(material => {
    const materialWater = WATER_USAGE[material.material] || 0;
    totalWater += materialWater * material.weight;
  });

  return Math.round(totalWater * 100) / 100;
}

/**
 * Calculate overall sustainability score (0-100)
 */
export function calculateSustainabilityScore(
  data: ProductLifecycleData,
  co2Emissions: number,
  waterUsage: number
): number {
  let score = 50; // Base score

  // CO2 impact (lower is better)
  const co2Score = Math.max(0, 50 - (co2Emissions * 5));
  score += (co2Score - 50) * 0.3;

  // Water impact (lower is better)
  const waterScore = Math.max(0, 50 - (waterUsage / 100));
  score += (waterScore - 50) * 0.2;

  // Recyclability
  score += (data.recyclability - 50) * 0.2;

  // Repairability
  score += (data.repairability - 50) * 0.1;

  // Lifespan (longer is better, normalized to 10 years)
  const lifespanScore = Math.min(100, (data.lifespan / 10) * 100);
  score += (lifespanScore - 50) * 0.1;

  // Certifications bonus
  const certificationBonus = data.certifications.reduce((sum, cert) => {
    return sum + CERTIFICATION_WEIGHTS[cert];
  }, 0);
  score += certificationBonus * 0.1;

  return Math.max(0, Math.min(100, Math.round(score)));
}

/**
 * Calculate circularity score (how well product fits circular economy)
 */
export function calculateCircularityScore(data: ProductLifecycleData): number {
  let score = 0;

  // Recyclability (40% weight)
  score += data.recyclability * 0.4;

  // Repairability (30% weight)
  score += data.repairability * 0.3;

  // Lifespan (20% weight) - normalized to 10 years
  const lifespanScore = Math.min(100, (data.lifespan / 10) * 100);
  score += lifespanScore * 0.2;

  // Material sustainability (10% weight)
  const sustainableMaterials = data.materials.filter(m => 
    ['organic-cotton', 'hemp', 'bamboo-fiber', 'recycled-plastic', 'recycled-aluminum'].includes(m.material)
  );
  const sustainableMaterialPercentage = sustainableMaterials.reduce((sum, m) => sum + m.percentage, 0);
  score += sustainableMaterialPercentage * 0.1;

  return Math.round(score);
}

/**
 * Calculate social impact score based on certifications and practices
 */
export function calculateSocialImpactScore(data: ProductLifecycleData): number {
  let score = 30; // Base score

  // Fair trade certification
  if (data.certifications.includes('fair-trade')) {
    score += 25;
  }

  // Organic certification (often includes fair labor practices)
  if (data.certifications.includes('organic')) {
    score += 15;
  }

  // Cruelty-free
  if (data.certifications.includes('cruelty-free')) {
    score += 10;
  }

  // Local sourcing (supports local communities)
  if (data.certifications.includes('local-sourced')) {
    score += 20;

  return Math.min(100, score);
}

/**
 * Main function to calculate all sustainability metrics
 */
export function calculateSustainabilityMetrics(data: ProductLifecycleData): SustainabilityMetrics {
  const co2Emissions = calculateCO2Emissions(data);
  const waterUsage = calculateWaterUsage(data);
  const sustainabilityScore = calculateSustainabilityScore(data, co2Emissions, waterUsage);
  const circularityScore = calculateCircularityScore(data);
  const socialImpactScore = calculateSocialImpactScore(data);
  
  const totalWeight = data.materials.reduce((sum, m) => sum + m.weight, 0);
  const carbonIntensity = totalWeight > 0 ? co2Emissions / totalWeight : 0;

  return {
    co2Emissions,
    waterUsage,
    recyclablePercentage: data.recyclability,
    sustainabilityScore,
    carbonIntensity: Math.round(carbonIntensity * 100) / 100,
    circularityScore,
    socialImpactScore,
  };
}

/**
 * Example usage with real product data
 */
export function getExampleCalculation(): SustainabilityMetrics {
  const bambooToothbrushData: ProductLifecycleData = {
    materials: [
      { material: 'bamboo-fiber', percentage: 80, weight: 0.02 }, // 20g bamboo handle
      { material: 'natural-rubber', percentage: 20, weight: 0.005 }, // 5g bristles
    ],
    manufacturing: 'simple-assembly',
    transportation: 'regional',
    packaging: 'compostable',
    certifications: ['organic', 'biodegradable', 'cruelty-free'],
    lifespan: 0.25, // 3 months
    recyclability: 95,
    repairability: 10, // Not repairable, but replaceable
  };

  return calculateSustainabilityMetrics(bambooToothbrushData);
}