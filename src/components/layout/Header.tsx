import { useState } from 'react'
import { motion } from 'framer-motion'
import { Link, useLocation } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet'
import { cn } from '@/lib/utils'
import { useFocusManagement, useKeyboardNavigation } from '@/hooks'

const navigation = [
  { name: 'Home', href: '/' },
  { name: 'Products', href: '/products' },
  { name: 'Recommend', href: '/recommend' },
  { name: 'About', href: '/about' },
  { name: 'Contact', href: '/contact' },
]

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const location = useLocation()

  const isActive = (href: string) => {
    if (href === '/') {
      return location.pathname === '/'
    }
    return location.pathname.startsWith(href)
  }

  // Focus management for mobile menu
  const { containerRef } = useFocusManagement(mobileMenuOpen, {
    restoreFocus: true,
    trapFocus: true,
  })

  // Keyboard navigation for mobile menu
  useKeyboardNavigation(mobileMenuOpen, {
    onEscape: () => setMobileMenuOpen(false),
  })

  return (
    <motion.header 
      className="bg-white/95 backdrop-blur-sm shadow-soft border-b border-neutral-200/50 sticky top-0 z-50"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <motion.div 
            className="flex items-center"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.2 }}
          >
            <Link 
              to="/" 
              className="flex items-center space-x-3 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 rounded-lg p-1"
              aria-label="Sustainable Products - Go to homepage"
            >
              <motion.div 
                className="h-10 w-10 rounded-full bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center shadow-lg"
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.6 }}
                role="img"
                aria-label="Sustainable Products logo"
              >
                <span className="text-white font-bold text-lg" aria-hidden="true">S</span>
              </motion.div>
              <span className="text-xl font-bold text-neutral-900 hidden sm:block">
                Sustainable Products
              </span>
              <span className="text-xl font-bold text-neutral-900 sm:hidden">
                SP
              </span>
            </Link>
          </motion.div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-1" role="navigation" aria-label="Main navigation">
            {navigation.map((item, index) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
              >
                <Link
                  to={item.href}
                  className={cn(
                    'relative px-4 py-2 text-sm font-medium transition-all duration-200 rounded-lg hover:bg-primary-50',
                    'focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2',
                    isActive(item.href)
                      ? 'text-primary-600'
                      : 'text-neutral-600 hover:text-primary-600'
                  )}
                  aria-current={isActive(item.href) ? 'page' : undefined}
                >
                  {item.name}
                  {isActive(item.href) && (
                    <motion.div
                      className="absolute bottom-0 left-1/2 w-1 h-1 bg-primary-600 rounded-full"
                      layoutId="activeIndicator"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      style={{ x: '-50%' }}
                      aria-hidden="true"
                    />
                  )}
                </Link>
              </motion.div>
            ))}
          </nav>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <SheetTrigger asChild>
                <motion.div
                  whileTap={{ scale: 0.95 }}
                >
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    className="md:hidden rounded-lg focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
                    aria-expanded={mobileMenuOpen}
                    aria-controls="mobile-menu"
                    aria-label={mobileMenuOpen ? "Close main menu" : "Open main menu"}
                  >
                    <motion.svg
                      className="h-6 w-6"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth="1.5"
                      stroke="currentColor"
                      animate={mobileMenuOpen ? { rotate: 90 } : { rotate: 0 }}
                      transition={{ duration: 0.2 }}
                      aria-hidden="true"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
                      />
                    </motion.svg>
                  </Button>
                </motion.div>
              </SheetTrigger>
              <SheetContent 
                side="right" 
                className="w-[300px] sm:w-[400px]"
                id="mobile-menu"
                ref={containerRef}
              >
                <motion.div 
                  className="flex flex-col space-y-4 mt-6"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3 }}
                  role="navigation"
                  aria-label="Mobile navigation"
                >
                  <div className="flex items-center space-x-3 pb-4 border-b border-neutral-200">
                    <div 
                      className="h-10 w-10 rounded-full bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center shadow-lg"
                      role="img"
                      aria-label="Sustainable Products logo"
                    >
                      <span className="text-white font-bold text-lg" aria-hidden="true">S</span>
                    </div>
                    <span className="text-lg font-bold text-neutral-900">
                      Sustainable Products
                    </span>
                  </div>
                  {navigation.map((item, index) => (
                    <motion.div
                      key={item.name}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: index * 0.1 }}
                    >
                      <Link
                        to={item.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className={cn(
                          'block text-base font-medium py-3 px-4 rounded-lg transition-all duration-200',
                          'focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2',
                          isActive(item.href)
                            ? 'text-primary-600 bg-primary-50 shadow-sm'
                            : 'text-neutral-600 hover:text-primary-600 hover:bg-primary-50'
                        )}
                        aria-current={isActive(item.href) ? 'page' : undefined}
                      >
                        {item.name}
                      </Link>
                    </motion.div>
                  ))}
                </motion.div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </motion.header>
  )
}