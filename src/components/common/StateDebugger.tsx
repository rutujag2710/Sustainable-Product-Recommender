import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useApp } from '../../context/AppContext';
import { useDataFlow, useDataSync, useDataConsistency } from '../../hooks/useDataFlow';
import { useErrorHandling } from '../../hooks/useErrorHandling';
import { useDataPersistence } from '../../hooks/useDataPersistence';
import { Button } from '../ui/button';

interface StateDebuggerProps {
  isVisible?: boolean;
  onToggle?: () => void;
}

export function StateDebugger({ isVisible = false, onToggle }: StateDebuggerProps) {
  const [activeTab, setActiveTab] = useState<'state' | 'data' | 'sync' | 'persistence'>('state');
  
  // Hooks
  const { state } = useApp();
  const dataFlow = useDataFlow();
  const dataSync = useDataSync();
  const dataConsistency = useDataConsistency();
  const { error, hasError, clearError } = useErrorHandling();
  const { persistedState, clearPersistedState } = useDataPersistence();
  
  if (!isVisible) {
    return (
      <Button
        onClick={onToggle}
        className="fixed bottom-4 right-4 z-50 bg-neutral-800 text-white hover:bg-neutral-700"
        size="sm"
      >
        Debug State
      </Button>
    );
  }
  
  const consistency = dataConsistency.validateConsistency();
  
  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: 100 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 100 }}
        className="fixed bottom-4 right-4 w-96 max-h-96 bg-white border border-neutral-200 rounded-lg shadow-lg z-50 overflow-hidden"
      >
        {/* Header */}
        <div className="flex items-center justify-between p-3 border-b bg-neutral-50">
          <h3 className="font-semibold text-neutral-900">State Debugger</h3>
          <Button onClick={onToggle} variant="ghost" size="sm">
            ×
          </Button>
        </div>
        
        {/* Tabs */}
        <div className="flex border-b">
          {(['state', 'data', 'sync', 'persistence'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 px-3 py-2 text-xs font-medium capitalize ${
                activeTab === tab
                  ? 'bg-primary-50 text-primary-600 border-b-2 border-primary-600'
                  : 'text-neutral-600 hover:text-neutral-900'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
        
        {/* Content */}
        <div className="p-3 max-h-64 overflow-y-auto text-xs">
          {activeTab === 'state' && (
            <div className="space-y-2">
              <div>
                <strong>Loading:</strong> {state.isLoading ? 'Yes' : 'No'}
              </div>
              <div>
                <strong>Error:</strong> {state.error || 'None'}
              </div>
              <div>
                <strong>Initialized:</strong> {state.isInitialized ? 'Yes' : 'No'}
              </div>
              <div>
                <strong>Search Query:</strong> "{state.searchQuery}"
              </div>
              <div>
                <strong>Current Page:</strong> {state.currentPage}
              </div>
              <div>
                <strong>Products:</strong> {state.allProducts.length} total, {state.filteredProducts.length} filtered, {state.displayedProducts.length} displayed
              </div>
              <div>
                <strong>Active Filters:</strong>
                <ul className="ml-2 mt-1">
                  <li>Categories: {state.filters.categories.length}</li>
                  <li>Brands: {state.filters.brands.length}</li>
                  <li>Eco Tags: {state.filters.ecoTags.length}</li>
                  <li>Rating: {state.filters.minRating}-{state.filters.maxRating}</li>
                </ul>
              </div>
            </div>
          )}
          
          {activeTab === 'data' && (
            <div className="space-y-2">
              <div>
                <strong>Ready:</strong> {dataFlow.isReady ? 'Yes' : 'No'}
              </div>
              <div>
                <strong>Has Data:</strong> {dataFlow.hasData ? 'Yes' : 'No'}
              </div>
              <div>
                <strong>Has Results:</strong> {dataFlow.resultStats.hasResults ? 'Yes' : 'No'}
              </div>
              <div>
                <strong>Is Filtered:</strong> {dataFlow.isFiltered ? 'Yes' : 'No'}
              </div>
              <div>
                <strong>Result Stats:</strong>
                <ul className="ml-2 mt-1">
                  <li>Total: {dataFlow.resultStats.total}</li>
                  <li>Filtered: {dataFlow.resultStats.filtered}</li>
                  <li>Displayed: {dataFlow.resultStats.displayed}</li>
                </ul>
              </div>
              <div>
                <strong>Consistency:</strong> {consistency.isConsistent ? 'Valid' : 'Invalid'}
                {!consistency.isConsistent && (
                  <ul className="ml-2 mt-1 text-red-600">
                    {consistency.issues.map((issue, i) => (
                      <li key={i}>• {issue}</li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          )}
          
          {activeTab === 'sync' && (
            <div className="space-y-2">
              <div>
                <strong>Sync Status:</strong> {dataSync.syncStatus}
              </div>
              <div>
                <strong>Data Version:</strong> {dataSync.dataVersion}
              </div>
              <div>
                <strong>Last Updated:</strong> {new Date(dataSync.lastUpdated).toLocaleTimeString()}
              </div>
              <div>
                <strong>Is Stale:</strong> {dataSync.isStale ? 'Yes' : 'No'}
              </div>
              {hasError && (
                <div className="p-2 bg-red-50 border border-red-200 rounded">
                  <strong className="text-red-800">Error:</strong>
                  <div className="text-red-600 mt-1">{error}</div>
                  <Button onClick={clearError} size="sm" className="mt-2">
                    Clear Error
                  </Button>
                </div>
              )}
            </div>
          )}
          
          {activeTab === 'persistence' && (
            <div className="space-y-2">
              <div>
                <strong>Has Persisted State:</strong> {persistedState ? 'Yes' : 'No'}
              </div>
              {persistedState && (
                <div>
                  <strong>Persisted Data:</strong>
                  <pre className="mt-1 p-2 bg-neutral-50 rounded text-xs overflow-x-auto">
                    {JSON.stringify(persistedState, null, 2)}
                  </pre>
                </div>
              )}
              <div className="flex space-x-2">
                <Button onClick={clearPersistedState} size="sm" variant="outline">
                  Clear Persisted
                </Button>
                <Button onClick={() => dataFlow.refreshData()} size="sm" variant="outline">
                  Refresh Data
                </Button>
              </div>
            </div>
          )}
        </div>
      </motion.div>
    </AnimatePresence>
  );
}