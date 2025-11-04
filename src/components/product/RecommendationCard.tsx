import React from 'react'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Eye } from 'lucide-react'
import type { RecommendationProduct } from '@/types'

interface RecommendationCardProps {
  product: RecommendationProduct
  onViewDetails: (id: string) => void
}

export function RecommendationCard({ product, onViewDetails }: RecommendationCardProps) {
  const getScoreColor = (score: number) => {
    if (score >= 80) return 'bg-green-500'
    if (score >= 60) return 'bg-yellow-500'
    return 'bg-orange-500'
  }

  const getScoreText = (score: number) => {
    if (score >= 80) return 'Excellent'
    if (score >= 60) return 'Good'
    return 'Fair'
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4, boxShadow: "0 10px 25px rgba(0,0,0,0.1)" }}
      transition={{ duration: 0.3 }}
      className="bg-white rounded-xl shadow-soft overflow-hidden border border-neutral-200 hover:border-primary-300"
    >
      {/* Product Image */}
      <div className="relative h-48 bg-gradient-to-br from-neutral-100 to-neutral-200">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover"
          onError={(e) => {
            const target = e.target as HTMLImageElement
            target.src = `https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&h=300&fit=crop&crop=center`
          }}
        />
        
        {/* Sustainability Score Badge */}
        <div className="absolute top-3 right-3">
          <div className={`${getScoreColor(product.sustainabilityScore)} text-white px-2 py-1 rounded-full text-xs font-bold shadow-md`}>
            {product.sustainabilityScore}
          </div>
        </div>
      </div>

      {/* Product Content */}
      <div className="p-6">
        <div className="mb-3">
          <h3 className="text-lg font-semibold text-neutral-900 mb-2 line-clamp-2">
            {product.name}
          </h3>
          <p className="text-sm text-neutral-600 line-clamp-3 mb-3">
            {product.description}
          </p>
        </div>

        {/* Eco Tags */}
        <div className="flex flex-wrap gap-2 mb-4">
          {product.ecoTags.slice(0, 3).map((tag, index) => (
            <Badge
              key={index}
              variant="secondary"
              className="text-xs bg-primary-100 text-primary-700 hover:bg-primary-200"
            >
              {tag}
            </Badge>
          ))}
          {product.ecoTags.length > 3 && (
            <Badge variant="outline" className="text-xs">
              +{product.ecoTags.length - 3} more
            </Badge>
          )}
        </div>

        {/* Sustainability Score */}
        <div className="mb-4">
          <div className="flex items-center justify-between text-sm mb-1">
            <span className="text-neutral-600">Sustainability</span>
            <span className="font-medium text-neutral-900">
              {getScoreText(product.sustainabilityScore)}
            </span>
          </div>
          <div className="w-full bg-neutral-200 rounded-full h-2">
            <div
              className={`h-2 rounded-full transition-all duration-500 ${getScoreColor(product.sustainabilityScore)}`}
              style={{ width: `${product.sustainabilityScore}%` }}
            />
          </div>
        </div>

        {/* View Details Button */}
        <Button
          onClick={() => onViewDetails(product.id)}
          className="w-full bg-primary-600 hover:bg-primary-700 text-white"
          size="sm"
        >
          <Eye className="mr-2 h-4 w-4" />
          View Details
        </Button>
      </div>
    </motion.div>
  )
}