import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Search } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

interface SearchBarProps {
  onSearch: (query: string) => void
  placeholder?: string
  className?: string
  defaultValue?: string
}

export function SearchBar({ 
  onSearch, 
  placeholder = "Search for sustainable products...", 
  className,
  defaultValue = ""
}: SearchBarProps) {
  const [query, setQuery] = useState(defaultValue)
  const [error, setError] = useState('')
  const [isFocused, setIsFocused] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    // Validation
    if (!query.trim()) {
      setError('Please enter a search term')
      return
    }
    
    if (query.trim().length < 2) {
      setError('Search term must be at least 2 characters')
      return
    }
    
    setError('')
    onSearch(query.trim())
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setQuery(e.target.value)
    if (error) {
      setError('')
    }
  }

  return (
    <motion.div 
      className={cn("w-full max-w-2xl", className)}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <form onSubmit={handleSubmit} className="relative">
        <motion.div 
          className="relative"
          whileHover={{ scale: 1.02 }}
          transition={{ duration: 0.2 }}
        >
          <motion.div
            className="absolute left-4 top-1/2 transform -translate-y-1/2"
            animate={{ 
              scale: isFocused ? 1.1 : 1,
              color: isFocused ? '#16a34a' : '#9ca3af'
            }}
            transition={{ duration: 0.2 }}
          >
            <Search className="h-5 w-5" />
          </motion.div>
          <motion.input
            type="text"
            value={query}
            onChange={handleInputChange}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            placeholder={placeholder}
            className={cn(
              "w-full pl-12 pr-4 py-4 text-lg border-2 rounded-full bg-white shadow-soft",
              "focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500",
              "transition-all duration-300 hover:shadow-soft-lg",
              error 
                ? "border-red-300 focus:border-red-500 focus:ring-red-500" 
                : "border-neutral-200 hover:border-primary-300"
            )}
            aria-label="Search for sustainable products"
            aria-describedby={error ? "search-error" : "search-help"}
            aria-invalid={error ? 'true' : 'false'}
            whileFocus={{ scale: 1.01 }}
          />
          
          {/* Hidden help text for screen readers */}
          <span id="search-help" className="sr-only">
            Enter at least 2 characters to search for sustainable products
          </span>
          
          {/* Animated border effect */}
          <motion.div
            className="absolute inset-0 rounded-full border-2 border-primary-400 opacity-0 pointer-events-none"
            animate={{ 
              opacity: isFocused ? 0.3 : 0,
              scale: isFocused ? 1.05 : 1
            }}
            transition={{ duration: 0.3 }}
          />
        </motion.div>
        
        <AnimatePresence>
          {error && (
            <motion.p 
              id="search-error" 
              className="text-red-600 text-sm mt-3 ml-4" 
              role="alert"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              {error}
            </motion.p>
          )}
        </AnimatePresence>
      </form>
    </motion.div>
  )
}