import type { RecommendationProduct } from '@/types'

// Static dummy data for recommendations
export const recommendationProducts: RecommendationProduct[] = [
  {
    id: 'rec-1',
    name: 'Bamboo Fiber Toothbrush',
    description: 'Sustainable bamboo toothbrush with soft bristles made from castor bean oil. Biodegradable and plastic-free alternative.',
    image: 'https://images.unsplash.com/photo-1607613009820-a29f7bb81c04?w=400&h=300&fit=crop&crop=center',
    ecoTags: ['Biodegradable', 'Plastic Free', 'Organic'],
    sustainabilityScore: 92
  },
  {
    id: 'rec-2',
    name: 'Organic Cotton Mesh Bags',
    description: 'Set of reusable produce bags made from certified organic cotton. Perfect replacement for single-use plastic bags.',
    image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=400&h=300&fit=crop&crop=center',
    ecoTags: ['Organic', 'Recyclable', 'Plastic Free'],
    sustainabilityScore: 88
  },
  {
    id: 'rec-3',
    name: 'Solar Power Bank',
    description: 'Portable solar-powered charger with high-capacity battery. Harness renewable energy to charge your devices anywhere.',
    image: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?w=400&h=300&fit=crop&crop=center',
    ecoTags: ['Renewable', 'Carbon Neutral', 'Eco-friendly'],
    sustainabilityScore: 85
  },
  {
    id: 'rec-4',
    name: 'Beeswax Food Storage Wraps',
    description: 'Natural food wraps made with organic cotton and sustainably sourced beeswax. Reusable alternative to plastic wrap.',
    image: 'https://images.unsplash.com/photo-1610701596007-11502861dcfa?w=400&h=300&fit=crop&crop=center',
    ecoTags: ['Organic', 'Biodegradable', 'Plastic Free'],
    sustainabilityScore: 90
  },
  {
    id: 'rec-5',
    name: 'Recycled Ocean Plastic Bottle',
    description: 'Durable water bottle crafted from 100% recycled ocean plastic waste. BPA-free with leak-proof design.',
    image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400&h=300&fit=crop&crop=center',
    ecoTags: ['Recyclable', 'Ocean Plastic', 'BPA-Free'],
    sustainabilityScore: 78
  },
  {
    id: 'rec-6',
    name: 'Hemp Fiber T-Shirt',
    description: 'Comfortable t-shirt made from 100% organic hemp fiber. Naturally antimicrobial and gets softer with each wash.',
    image: 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=400&h=300&fit=crop&crop=center',
    ecoTags: ['Organic', 'Fair Trade', 'Biodegradable'],
    sustainabilityScore: 87
  }
]

// Function to get random recommendations (simulating search results)
export function getRecommendations(query: string, category?: string, preference?: string): RecommendationProduct[] {
  // Simulate different results based on query
  const queryLower = query.toLowerCase()
  
  // Filter based on query keywords
  let filtered = recommendationProducts
  
  if (queryLower.includes('tooth') || queryLower.includes('brush')) {
    filtered = [recommendationProducts[0]] // Bamboo toothbrush
  } else if (queryLower.includes('bag') || queryLower.includes('shopping')) {
    filtered = [recommendationProducts[1]] // Cotton bags
  } else if (queryLower.includes('charger') || queryLower.includes('power') || queryLower.includes('solar')) {
    filtered = [recommendationProducts[2]] // Solar power bank
  } else if (queryLower.includes('wrap') || queryLower.includes('food') || queryLower.includes('storage')) {
    filtered = [recommendationProducts[3]] // Beeswax wraps
  } else if (queryLower.includes('bottle') || queryLower.includes('water')) {
    filtered = [recommendationProducts[4]] // Recycled bottle
  } else if (queryLower.includes('shirt') || queryLower.includes('clothing') || queryLower.includes('clothes')) {
    filtered = [recommendationProducts[5]] // Hemp shirt
  } else {
    // Return a random selection of 3-4 products for other queries
    const shuffled = [...recommendationProducts].sort(() => 0.5 - Math.random())
    filtered = shuffled.slice(0, Math.floor(Math.random() * 2) + 3) // 3-4 products
  }
  
  // Apply category filter if specified
  if (category) {
    // Simple category matching - in a real app this would be more sophisticated
    if (category === 'Electronics' && !queryLower.includes('charger') && !queryLower.includes('power')) {
      filtered = [recommendationProducts[2]] // Solar power bank
    } else if (category === 'Clothing' && !queryLower.includes('shirt') && !queryLower.includes('clothing')) {
      filtered = [recommendationProducts[5]] // Hemp shirt
    } else if (category === 'Food' && !queryLower.includes('wrap') && !queryLower.includes('food')) {
      filtered = [recommendationProducts[3]] // Beeswax wraps
    } else if (category === 'Household' && !queryLower.includes('bag') && !queryLower.includes('bottle')) {
      filtered = [recommendationProducts[1], recommendationProducts[4]] // Bags and bottle
    }
  }
  
  // Apply preference filter if specified
  if (preference) {
    filtered = filtered.filter(product => 
      product.ecoTags.some(tag => 
        tag.toLowerCase().includes(preference.toLowerCase()) ||
        (preference === 'Low Carbon' && tag.toLowerCase().includes('carbon')) ||
        (preference === 'Vegan' && tag.toLowerCase().includes('organic'))
      )
    )
  }
  
  return filtered
}

// Function to simulate empty results for certain queries
export function hasResults(query: string): boolean {
  const emptyQueries = ['plastic cup', 'disposable', 'single use', 'non-recyclable']
  return !emptyQueries.some(emptyQuery => query.toLowerCase().includes(emptyQuery))
}