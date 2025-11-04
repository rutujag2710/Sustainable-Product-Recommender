import { Product, EcoTag } from '../types';

// Eco tags with consistent colors
export const ecoTags: EcoTag[] = [
  { id: 'recyclable', name: 'Recyclable', color: '#22c55e' },
  { id: 'organic', name: 'Organic', color: '#16a34a' },
  { id: 'vegan', name: 'Vegan', color: '#15803d' },
  { id: 'eco-friendly', name: 'Eco-friendly', color: '#059669' },
  { id: 'biodegradable', name: 'Biodegradable', color: '#047857' },
  { id: 'renewable', name: 'Renewable', color: '#065f46' },
  { id: 'fair-trade', name: 'Fair Trade', color: '#84cc16' },
  { id: 'carbon-neutral', name: 'Carbon Neutral', color: '#65a30d' },
  { id: 'plastic-free', name: 'Plastic Free', color: '#166534' },
  { id: 'cruelty-free', name: 'Cruelty Free', color: '#14532d' }
];

// Comprehensive dummy product data
export const products: Product[] = [
  {
    id: '1',
    name: 'Bamboo Toothbrush Set',
    description: 'Eco-friendly bamboo toothbrushes with biodegradable bristles. Perfect for reducing plastic waste in your daily routine.',
    image: 'https://images.unsplash.com/photo-1607613009820-a29f7bb81c04?w=400&h=400&fit=crop',
    images: ['https://images.unsplash.com/photo-1607613009820-a29f7bb81c04?w=400&h=400&fit=crop', 'https://images.unsplash.com/photo-1607613009820-a29f7bb81c04?w=400&h=400&fit=crop'],
    sustainabilityScore: 92,
    ecoTags: [ecoTags[1], ecoTags[4], ecoTags[8]], // Organic, Biodegradable, Plastic Free
    category: 'Personal Care',
    brand: 'EcoSmile',
    price: 2099,
    ingredients: ['Bamboo handle', 'Plant-based bristles', 'Natural wax coating'],
    environmentalImpact: {
      co2Emissions: 0.5,
      recyclablePercentage: 95,
      organicPercentage: 100,
      waterUsage: 2.1,
      packaging: 'Compostable cardboard'
    },
    similarProducts: ['2', '3']
  },
  {
    id: '2',
    name: 'Organic Cotton Reusable Bags',
    description: 'Set of 5 organic cotton mesh bags perfect for grocery shopping and reducing single-use plastic bags.',
    image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=400&h=400&fit=crop',
    sustainabilityScore: 88,
    ecoTags: [ecoTags[1], ecoTags[0], ecoTags[8]], // Organic, Recyclable, Plastic Free
    category: 'Home & Garden',
    brand: 'GreenCarry',
    price: 1699,
    ingredients: ['100% Organic Cotton', 'Natural cotton drawstring'],
    environmentalImpact: {
      co2Emissions: 1.2,
      recyclablePercentage: 100,
      organicPercentage: 100,
      waterUsage: 15.3,
      packaging: 'Recycled paper'
    },
    similarProducts: ['1', '4']
  },
  {
    id: '3',
    name: 'Solar-Powered Phone Charger',
    description: 'Portable solar charger with high-efficiency panels. Charge your devices using clean renewable energy.',
    image: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?w=400&h=400&fit=crop',
    sustainabilityScore: 85,
    ecoTags: [ecoTags[5], ecoTags[3], ecoTags[7]], // Renewable, Eco-friendly, Carbon Neutral
    category: 'Electronics',
    brand: 'SolarTech',
    price: 6699,
    environmentalImpact: {
      co2Emissions: 2.8,
      recyclablePercentage: 75,
      organicPercentage: 0,
      waterUsage: 45.2,
      packaging: 'Recycled cardboard'
    },
    similarProducts: ['5', '6']
  },
  {
    id: '4',
    name: 'Beeswax Food Wraps',
    description: 'Natural alternative to plastic wrap made from organic cotton and sustainably sourced beeswax.',
    image: 'https://images.unsplash.com/photo-1610701596007-11502861dcfa?w=400&h=400&fit=crop',
    sustainabilityScore: 90,
    ecoTags: [ecoTags[1], ecoTags[4], ecoTags[8]], // Organic, Biodegradable, Plastic Free
    category: 'Kitchen',
    brand: 'BeeGreen',
    price: 2799,
    ingredients: ['Organic cotton', 'Sustainably sourced beeswax', 'Organic jojoba oil', 'Tree resin'],
    environmentalImpact: {
      co2Emissions: 0.8,
      recyclablePercentage: 0,
      organicPercentage: 95,
      waterUsage: 8.7,
      packaging: 'Compostable packaging'
    },
    similarProducts: ['2', '7']
  },
  {
    id: '5',
    name: 'Recycled Plastic Water Bottle',
    description: 'Durable water bottle made from 100% recycled ocean plastic. BPA-free and dishwasher safe.',
    image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400&h=400&fit=crop',
    sustainabilityScore: 78,
    ecoTags: [ecoTags[0], ecoTags[3]], // Recyclable, Eco-friendly
    category: 'Personal Care',
    brand: 'OceanSave',
    price: 2499,
    environmentalImpact: {
      co2Emissions: 3.2,
      recyclablePercentage: 100,
      organicPercentage: 0,
      waterUsage: 12.4,
      packaging: 'Recycled cardboard'
    },
    similarProducts: ['3', '8']
  },
  {
    id: '6',
    name: 'Organic Hemp Clothing Set',
    description: 'Comfortable and sustainable clothing made from organic hemp fiber. Naturally antimicrobial and durable.',
    image: 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=400&h=400&fit=crop',
    sustainabilityScore: 87,
    ecoTags: [ecoTags[1], ecoTags[4], ecoTags[6]], // Organic, Biodegradable, Fair Trade
    category: 'Clothing',
    brand: 'HempWear',
    price: 7499,
    ingredients: ['100% Organic Hemp', 'Natural dyes', 'Organic cotton thread'],
    environmentalImpact: {
      co2Emissions: 4.1,
      recyclablePercentage: 85,
      organicPercentage: 100,
      waterUsage: 125.6,
      packaging: 'Biodegradable mailer'
    },
    similarProducts: ['9', '10']
  },
  {
    id: '7',
    name: 'Compostable Cleaning Pods',
    description: 'Plant-based cleaning pods that dissolve completely. Safe for septic systems and waterways.',
    image: 'https://images.unsplash.com/photo-1563453392212-326f5e854473?w=400&h=400&fit=crop',
    sustainabilityScore: 93,
    ecoTags: [ecoTags[4], ecoTags[8], ecoTags[7]], // Biodegradable, Plastic Free, Carbon Neutral
    category: 'Cleaning',
    brand: 'CleanGreen',
    price: 1599,
    ingredients: ['Plant-based surfactants', 'Essential oils', 'Sodium carbonate', 'Citric acid'],
    environmentalImpact: {
      co2Emissions: 0.3,
      recyclablePercentage: 0,
      organicPercentage: 85,
      waterUsage: 3.2,
      packaging: 'Compostable pouch'
    },
    similarProducts: ['4', '11']
  },
  {
    id: '8',
    name: 'Sustainable Yoga Mat',
    description: 'Non-toxic yoga mat made from natural rubber and cork. Provides excellent grip and cushioning.',
    image: 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=400&h=400&fit=crop',
    sustainabilityScore: 82,
    ecoTags: [ecoTags[1], ecoTags[4], ecoTags[9]], // Organic, Biodegradable, Cruelty Free
    category: 'Fitness',
    brand: 'ZenMat',
    price: 5799,
    ingredients: ['Natural rubber', 'Cork', 'Plant-based dyes'],
    environmentalImpact: {
      co2Emissions: 5.7,
      recyclablePercentage: 70,
      organicPercentage: 90,
      waterUsage: 28.3,
      packaging: 'Recycled cardboard tube'
    },
    similarProducts: ['5', '12']
  },
  {
    id: '9',
    name: 'LED Grow Light (Solar Compatible)',
    description: 'Energy-efficient LED grow light perfect for indoor gardening. Compatible with solar power systems.',
    image: 'https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?w=400&h=400&fit=crop',
    sustainabilityScore: 79,
    ecoTags: [ecoTags[5], ecoTags[3]], // Renewable, Eco-friendly
    category: 'Home & Garden',
    brand: 'GrowGreen',
    price: 10499,
    environmentalImpact: {
      co2Emissions: 8.4,
      recyclablePercentage: 80,
      organicPercentage: 0,
      waterUsage: 67.8,
      packaging: 'Recycled foam padding'
    },
    similarProducts: ['3', '6']
  },
  {
    id: '10',
    name: 'Organic Skincare Set',
    description: 'Complete skincare routine with certified organic ingredients. Packaged in refillable glass containers.',
    image: 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=400&h=400&fit=crop',
    sustainabilityScore: 91,
    ecoTags: [ecoTags[1], ecoTags[9], ecoTags[6]], // Organic, Cruelty Free, Fair Trade
    category: 'Personal Care',
    brand: 'PureSkin',
    price: 13199,
    ingredients: ['Organic aloe vera', 'Organic jojoba oil', 'Organic shea butter', 'Essential oils'],
    environmentalImpact: {
      co2Emissions: 2.1,
      recyclablePercentage: 95,
      organicPercentage: 98,
      waterUsage: 18.9,
      packaging: 'Refillable glass containers'
    },
    similarProducts: ['1', '4']
  },
  {
    id: '11',
    name: 'Biodegradable Phone Case',
    description: 'Protective phone case made from plant-based materials. Fully compostable at end of life.',
    image: 'https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=400&h=400&fit=crop',
    sustainabilityScore: 86,
    ecoTags: [ecoTags[4], ecoTags[8], ecoTags[1]], // Biodegradable, Plastic Free, Organic
    category: 'Electronics',
    brand: 'EcoCase',
    price: 2899,
    ingredients: ['Plant-based bioplastic', 'Natural fiber reinforcement', 'Organic dyes'],
    environmentalImpact: {
      co2Emissions: 1.8,
      recyclablePercentage: 0,
      organicPercentage: 75,
      waterUsage: 9.4,
      packaging: 'Compostable mailer'
    },
    similarProducts: ['7', '3']
  },
  {
    id: '12',
    name: 'Sustainable Coffee Cups',
    description: 'Reusable coffee cups made from bamboo fiber and corn starch. Lightweight and durable.',
    image: 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=400&h=400&fit=crop',
    sustainabilityScore: 84,
    ecoTags: [ecoTags[4], ecoTags[0], ecoTags[8]], // Biodegradable, Recyclable, Plastic Free
    category: 'Kitchen',
    brand: 'CupGreen',
    price: 3599,
    ingredients: ['Bamboo fiber', 'Corn starch', 'Natural silicone lid'],
    environmentalImpact: {
      co2Emissions: 2.3,
      recyclablePercentage: 85,
      organicPercentage: 80,
      waterUsage: 14.7,
      packaging: 'Recycled cardboard'
    },
    similarProducts: ['8', '2']
  }
];

// Categories for filtering
export const categories = [
  'Personal Care',
  'Home & Garden', 
  'Electronics',
  'Kitchen',
  'Clothing',
  'Cleaning',
  'Fitness'
];

// Brands for filtering
export const brands = [
  'EcoSmile',
  'GreenCarry',
  'SolarTech',
  'BeeGreen',
  'OceanSave',
  'HempWear',
  'CleanGreen',
  'ZenMat',
  'GrowGreen',
  'PureSkin',
  'EcoCase',
  'CupGreen'
];