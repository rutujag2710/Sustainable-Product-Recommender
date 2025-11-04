import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { SearchBar } from '@/components/forms'
import { Button } from '@/components/ui/button'
import { Leaf, Recycle, Heart } from 'lucide-react'

export function HomePage() {
  const navigate = useNavigate()

  const handleSearch = (query: string) => {
    // Navigate to products page with search query as URL parameter
    navigate(`/products?q=${encodeURIComponent(query)}`)
  }

  const handleFindSustainableOptions = () => {
    // Navigate to products page without search query
    navigate('/products')
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.6,
        staggerChildren: 0.2
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  }

  const iconVariants = {
    hidden: { scale: 0, rotate: -180 },
    visible: {
      scale: 1,
      rotate: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut"
      }
    }
  }

  return (
    <div className="min-h-[80vh] bg-gradient-to-br from-primary-50 to-secondary-50">
      <motion.div 
        className="container mx-auto px-4 py-16"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Hero Section */}
        <div className="text-center max-w-4xl mx-auto">
          <motion.h1 
            className="text-5xl md:text-6xl font-bold text-neutral-900 mb-6 leading-tight"
            variants={itemVariants}
          >
            Find Eco-Friendly Alternatives for{' '}
            <span className="text-primary-600">Everyday Products</span>
          </motion.h1>
          
          <motion.p 
            className="text-xl text-neutral-600 mb-12 max-w-2xl mx-auto"
            variants={itemVariants}
          >
            Discover sustainable products that help protect our planet while meeting your daily needs
          </motion.p>

          {/* Search Section */}
          <motion.div 
            className="mb-8"
            variants={itemVariants}
          >
            <SearchBar 
              onSearch={handleSearch}
              placeholder="Search for sustainable alternatives..."
              className="mx-auto"
            />
          </motion.div>

          <motion.div
            variants={itemVariants}
          >
            <Button 
              onClick={handleFindSustainableOptions}
              size="lg"
              className="text-lg px-8 py-4 h-auto rounded-full shadow-lg hover:shadow-xl transition-shadow duration-300"
            >
              Find Sustainable Options
            </Button>
          </motion.div>
        </div>

        {/* Feature Icons Section */}
        <motion.div 
          className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto"
          variants={containerVariants}
        >
          <motion.div 
            className="text-center p-6"
            variants={itemVariants}
          >
            <motion.div 
              className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 rounded-full mb-4"
              variants={iconVariants}
            >
              <Leaf className="w-8 h-8 text-primary-600" />
            </motion.div>
            <h3 className="text-xl font-semibold text-neutral-900 mb-2">
              Eco-Friendly
            </h3>
            <p className="text-neutral-600">
              Products that minimize environmental impact
            </p>
          </motion.div>

          <motion.div 
            className="text-center p-6"
            variants={itemVariants}
          >
            <motion.div 
              className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 rounded-full mb-4"
              variants={iconVariants}
            >
              <Recycle className="w-8 h-8 text-primary-600" />
            </motion.div>
            <h3 className="text-xl font-semibold text-neutral-900 mb-2">
              Sustainable
            </h3>
            <p className="text-neutral-600">
              Made with renewable and recyclable materials
            </p>
          </motion.div>

          <motion.div 
            className="text-center p-6"
            variants={itemVariants}
          >
            <motion.div 
              className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 rounded-full mb-4"
              variants={iconVariants}
            >
              <Heart className="w-8 h-8 text-primary-600" />
            </motion.div>
            <h3 className="text-xl font-semibold text-neutral-900 mb-2">
              Ethical
            </h3>
            <p className="text-neutral-600">
              Supporting fair trade and responsible practices
            </p>
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  )
}