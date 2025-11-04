import { ReactNode } from 'react'
import { motion } from 'framer-motion'
import { Header } from './Header'
import { Footer } from './Footer'
import { SkipLink } from '../common/SkipLink'

interface LayoutProps {
  children: ReactNode
}

export function Layout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-neutral-50 to-neutral-100 flex flex-col">
      <SkipLink href="#main-content">Skip to main content</SkipLink>
      <SkipLink href="#navigation">Skip to navigation</SkipLink>
      
      <Header />
      <motion.main 
        id="main-content"
        className="flex-1"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
        role="main"
        tabIndex={-1}
      >
        {children}
      </motion.main>
      <Footer />
    </div>
  )
}