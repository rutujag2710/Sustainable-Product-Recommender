import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Leaf, Recycle, Heart, Globe, Users, Target } from 'lucide-react'

export function AboutPage() {
  const navigate = useNavigate()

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

  const values = [
    {
      icon: Leaf,
      title: "Environmental Responsibility",
      description: "We believe in protecting our planet for future generations by promoting products that minimize environmental impact."
    },
    {
      icon: Users,
      title: "Community Impact",
      description: "Supporting brands that prioritize fair trade, ethical labor practices, and positive community development."
    },
    {
      icon: Target,
      title: "Transparency",
      description: "Providing clear, honest information about product sustainability so you can make informed choices."
    }
  ]

  const stats = [
    { number: "10,000+", label: "Sustainable Products" },
    { number: "500+", label: "Eco-Friendly Brands" },
    { number: "50,000+", label: "Happy Customers" },
    { number: "1M+", label: "CO₂ Saved (kg)" }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-secondary-50">
      <motion.div 
        className="container mx-auto px-4 py-16"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Hero Section */}
        <motion.div className="text-center max-w-4xl mx-auto mb-16" variants={itemVariants}>
          <h1 className="text-5xl md:text-6xl font-bold text-neutral-900 mb-6">
            Our <span className="text-primary-600">Mission</span>
          </h1>
          <p className="text-xl text-neutral-600 mb-8 leading-relaxed">
            We're dedicated to making sustainable living accessible and easy for everyone. 
            Our platform connects conscious consumers with eco-friendly alternatives that 
            help protect our planet while meeting everyday needs.
          </p>
        </motion.div>

        {/* Mission Statement */}
        <motion.div variants={itemVariants} className="mb-16">
          <Card className="p-8 md:p-12 bg-white/80 backdrop-blur-sm border-0 shadow-lg">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 rounded-full mb-6">
                <Globe className="w-8 h-8 text-primary-600" />
              </div>
              <h2 className="text-3xl font-bold text-neutral-900 mb-6">
                Why Sustainability Matters
              </h2>
              <div className="max-w-3xl mx-auto text-lg text-neutral-700 leading-relaxed space-y-4">
                <p>
                  Our planet faces unprecedented environmental challenges. Climate change, 
                  pollution, and resource depletion threaten the world we'll leave for future generations.
                </p>
                <p>
                  Every purchase decision is an opportunity to make a positive impact. By choosing 
                  sustainable products, we reduce waste, lower carbon emissions, and support 
                  companies that prioritize environmental responsibility.
                </p>
                <p>
                  Small changes in our daily choices can create massive collective impact. 
                  Together, we can build a more sustainable future, one product at a time.
                </p>
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Values Section */}
        <motion.div variants={itemVariants} className="mb-16">
          <h2 className="text-3xl font-bold text-center text-neutral-900 mb-12">
            Our Values
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                variants={itemVariants}
                className="text-center"
              >
                <Card className="p-6 h-full bg-white/80 backdrop-blur-sm border-0 shadow-lg hover:shadow-xl transition-shadow duration-300">
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-primary-100 rounded-full mb-4">
                    <value.icon className="w-6 h-6 text-primary-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-neutral-900 mb-3">
                    {value.title}
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    {value.description}
                  </p>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Stats Section */}
        <motion.div variants={itemVariants} className="mb-16">
          <Card className="p-8 md:p-12 bg-primary-600 text-white border-0 shadow-lg">
            <h2 className="text-3xl font-bold text-center mb-12">
              Our Impact So Far
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {stats.map((stat, index) => (
                <div key={stat.label} className="text-center">
                  <div className="text-3xl md:text-4xl font-bold mb-2">
                    {stat.number}
                  </div>
                  <div className="text-primary-100 text-sm md:text-base">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </motion.div>

        {/* Call to Action */}
        <motion.div variants={itemVariants} className="text-center">
          <h2 className="text-3xl font-bold text-neutral-900 mb-6">
            Ready to Make a Difference?
          </h2>
          <p className="text-xl text-neutral-600 mb-8 max-w-2xl mx-auto">
            Join thousands of conscious consumers who are making sustainable choices every day.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              onClick={() => navigate('/products')}
              size="lg"
              className="text-lg px-8 py-4 h-auto rounded-full shadow-lg hover:shadow-xl transition-shadow duration-300"
            >
              Explore Products
            </Button>
            <Button 
              onClick={() => navigate('/contact')}
              variant="outline"
              size="lg"
              className="text-lg px-8 py-4 h-auto rounded-full border-2 border-primary-600 text-primary-600 hover:bg-primary-50"
            >
              Contact Us
            </Button>
          </div>
        </motion.div>
      </motion.div>
    </div>
  )
}