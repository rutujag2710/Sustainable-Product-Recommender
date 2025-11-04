import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { RecommendationSearch } from '@/components/forms'
import { RecommendationCard } from '@/components/product'
import { getRecommendations, hasResults } from '@/data'
import type { RecommendationQuery, RecommendationProduct } from '@/types'

const pageVariants = {
  initial: { opacity: 0, y: 20 },
  in: { opacity: 1, y: 0 },
  out: { opacity: 0, y: -20 }
}

const pageTransition = {
  type: 'tween',
  ease: 'anticipate',
  duration: 0.5
}

const recommendationGridVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
}

const recommendationCardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
}

export function RecommendPage() {
  const [showResults, setShowResults] = useState(false)
  const [recommendations, setRecommendations] = useState<RecommendationProduct[]>([])
  const [searchQuery, setSearchQuery] = useState('')
  const [isEmpty, setIsEmpty] = useState(false)
  const navigate = useNavigate()

  const handleRecommend = (query: RecommendationQuery) => {
    setSearchQuery(query.query)
    
    // Check if this query should return empty results
    if (!hasResults(query.query)) {
      setRecommendations([])
      setIsEmpty(true)
      setShowResults(true)
      return
    }

    // Get recommendations based on query
    const results = getRecommendations(query.query, query.category, query.preference)
    setRecommendations(results)
    setIsEmpty(results.length === 0)
    setShowResults(true)
  }

  const handleViewDetails = (productId: string) => {
    // Navigate to product details page
    navigate(`/products/${productId}`)
  }

  const handleNewSearch = () => {
    setShowResults(false)
    setRecommendations([])
    setSearchQuery('')
    setIsEmpty(false)
  }

  return (
    <motion.div
      initial="initial"
      animate="in"
      exit="out"
      variants={pageVariants}
      transition={pageTransition}
      className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-secondary-50"
    >
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        <AnimatePresence mode="wait">
          {!showResults ? (
            <motion.div
              key="search"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
            >
              <RecommendationSearch onRecommend={handleRecommend} />
            </motion.div>
          ) : (
            <motion.div
              key="results"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
            >
              {/* Results Header */}
              <div className="text-center mb-8">
                <motion.h1 
                  className="text-3xl md:text-4xl font-bold text-neutral-900 mb-4"
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1, duration: 0.6 }}
                >
                  Recommendations for "{searchQuery}"
                </motion.h1>
                <motion.button
                  onClick={handleNewSearch}
                  className="text-primary-600 hover:text-primary-700 font-medium underline"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.2, duration: 0.5 }}
                >
                  ← Search for something else
                </motion.button>
              </div>

              {/* Results Content */}
              {isEmpty ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.3, duration: 0.5 }}
                  className="bg-white rounded-xl shadow-soft p-12 text-center"
                >
                  <div className="text-6xl mb-4">🌱</div>
                  <h3 className="text-xl font-semibold text-neutral-900 mb-2">
                    No sustainable products found. Try another item!
                  </h3>
                  <p className="text-neutral-600 mb-6">
                    We couldn't find eco-friendly alternatives for "{searchQuery}". 
                    Try searching for a different product or use more general terms.
                  </p>
                  <button
                    onClick={handleNewSearch}
                    className="bg-primary-600 hover:bg-primary-700 text-white px-6 py-3 rounded-lg font-medium transition-colors duration-200"
                  >
                    Try Another Search
                  </button>
                </motion.div>
              ) : (
                <motion.div
                  variants={recommendationGridVariants}
                  initial="hidden"
                  animate="visible"
                  className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
                >
                  {recommendations.map((product) => (
                    <motion.div
                      key={product.id}
                      variants={recommendationCardVariants}
                      transition={{ duration: 0.5 }}
                    >
                      <RecommendationCard
                        product={product}
                        onViewDetails={handleViewDetails}
                      />
                    </motion.div>
                  ))}
                </motion.div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Footer */}
        <motion.footer
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.5 }}
          className="text-center mt-16 py-8 border-t border-neutral-200/60"
        >
          <p className="text-neutral-600 text-sm font-medium">
            © 2025 Sustainable Product Recommender | Made with ♻️
          </p>
        </motion.footer>
      </div>
    </motion.div>
  )
}