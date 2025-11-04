import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.tsx'
import { initializePerformanceOptimizations } from './utils/preload'
import { registerSW } from './utils/serviceWorker'
import './index.css'

// Initialize performance optimizations
initializePerformanceOptimizations();

// Register service worker for caching (production only)
if (import.meta.env.PROD) {
  registerSW();
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)