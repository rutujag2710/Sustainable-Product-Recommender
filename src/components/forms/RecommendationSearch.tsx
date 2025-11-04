import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select } from '@/components/ui/select'
import { Search } from 'lucide-react'
import type { RecommendationQuery } from '@/types'

interface RecommendationSearchProps {
  onRecommend: (query: RecommendationQuery) => void
}

const categories = [
  { value: '', label: 'All Categories' },
  { value: 'Food', label: 'Food' },
  { value: 'Household', label: 'Household' },
  { value: 'Clothing', label: 'Clothing' },
  { value: 'Electronics', label: 'Electronics' },
]

const preferences = [
  { value: '', label: 'All Preferences' },
  { value: 'Vegan', label: 'Vegan' },
  { value: 'Recyclable', label: 'Recyclable' },
  { value: 'Biodegradable', label: 'Biodegradable' },
  { value: 'Low Carbon', label: 'Low Carbon' },
]

export function RecommendationSearch({ onRecommend }: RecommendationSearchProps) {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('')
  const [preference, setPreference] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (query.trim()) {
      onRecommend({
        query: query.trim(),
        category: category as RecommendationQuery['category'] || undefined,
        preference: preference as RecommendationQuery['preference'] || undefined,
      })
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="bg-white rounded-xl shadow-soft p-8 mb-8"
    >
      <div className="text-center mb-8">
        <motion.h2 
          className="text-2xl md:text-3xl font-bold text-neutral-900 mb-2"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.5 }}
        >
          Find Sustainable Recommendations
        </motion.h2>
        <motion.p 
          className="text-neutral-600"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          Enter a product name to explore eco-friendly alternatives.
        </motion.p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
        >
          <Label htmlFor="search-input" className="text-sm font-medium text-neutral-700 mb-2 block">
            Product Search
          </Label>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-neutral-400 h-5 w-5" />
            <Input
              id="search-input"
              type="text"
              placeholder="Search for a product (e.g., toothpaste, bottle, shampoo)"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="pl-10 h-12 text-base border-neutral-300 focus:border-primary-500 focus:ring-primary-500"
              required
            />
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
          >
            <Label htmlFor="category-select" className="text-sm font-medium text-neutral-700 mb-2 block">
              Category (Optional)
            </Label>
            <Select 
              id="category-select" 
              value={category} 
              onChange={(e) => setCategory(e.target.value)}
              className="h-12 border-neutral-300 focus:border-primary-500 focus:ring-primary-500"
            >
              <option value="">Select category</option>
              {categories.map((cat) => (
                <option key={cat.value} value={cat.value}>
                  {cat.label}
                </option>
              ))}
            </Select>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.5 }}
          >
            <Label htmlFor="preference-select" className="text-sm font-medium text-neutral-700 mb-2 block">
              Preference (Optional)
            </Label>
            <Select 
              id="preference-select" 
              value={preference} 
              onChange={(e) => setPreference(e.target.value)}
              className="h-12 border-neutral-300 focus:border-primary-500 focus:ring-primary-500"
            >
              <option value="">Select preference</option>
              {preferences.map((pref) => (
                <option key={pref.value} value={pref.value}>
                  {pref.label}
                </option>
              ))}
            </Select>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.5 }}
          className="text-center"
        >
          <Button
            type="submit"
            size="lg"
            className="bg-primary-600 hover:bg-primary-700 text-white px-8 py-3 text-base font-medium rounded-lg shadow-md hover:shadow-lg transition-all duration-200"
            disabled={!query.trim()}
          >
            <Search className="mr-2 h-5 w-5" />
            Recommend
          </Button>
        </motion.div>
      </form>
    </motion.div>
  )
}