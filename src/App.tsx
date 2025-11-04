import React from 'react'
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import { Layout } from '@/components/layout'
import { ToastProvider } from '@/context/ToastContext'
import { AppProvider } from '@/context/AppContext'
import { ErrorBoundary, useScreenReaderAnnouncement } from '@/components/common'
import { PerformanceMonitor } from '@/components/dev/PerformanceMonitor'
import { 
  HomePage, 
  ProductsPage, 
  ProductDetailPage, 
  AboutPage, 
  ContactPage,
  RecommendPage 
} from '@/pages'
import './App.css'

function AnimatedRoutes() {
  const location = useLocation()
  const { announce, ScreenReaderAnnouncement } = useScreenReaderAnnouncement()
  
  // Announce page changes to screen readers
  React.useEffect(() => {
    const pageNames: Record<string, string> = {
      '/': 'Home page',
      '/products': 'Products page',
      '/recommend': 'Recommend page',
      '/about': 'About page',
      '/contact': 'Contact page',
    }
    
    const pageName = pageNames[location.pathname] || 'Page'
    announce(`Navigated to ${pageName}`, 'polite')
  }, [location.pathname, announce])
  
  return (
    <>
      <ScreenReaderAnnouncement />
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<HomePage />} />
          <Route path="/products" element={<ProductsPage />} />
          <Route path="/products/:id" element={<ProductDetailPage />} />
          <Route path="/recommend" element={<RecommendPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
        </Routes>
      </AnimatePresence>
    </>
  )
}

function App() {
  return (
    <ErrorBoundary>
      <AppProvider>
        <ToastProvider>
          <Router>
            <Layout>
              <AnimatedRoutes />
            </Layout>
            <PerformanceMonitor />
          </Router>
        </ToastProvider>
      </AppProvider>
    </ErrorBoundary>
  )
}

export default App