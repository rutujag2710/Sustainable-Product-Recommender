import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Layout } from '@/components/layout/Layout'
import { SearchBar } from '@/components/forms/SearchBar'
import { ProductCard } from '@/components/product/ProductCard'
import { Product } from '@/types'

const mockProduct: Product = {
  id: '1',
  name: 'Test Product',
  description: 'A test product',
  image: '/test.jpg',
  sustainabilityScore: 75,
  ecoTags: [{ id: '1', name: 'Eco-friendly', color: '#22c55e' }],
  category: 'Test',
  brand: 'Test Brand',
  price: 19.99,
  environmentalImpact: {
    co2Emissions: 1.5,
    recyclablePercentage: 80,
    organicPercentage: 60,
  },
}

describe('Accessibility Integration', () => {
  it('provides comprehensive keyboard navigation', async () => {
    const user = userEvent.setup()
    const mockOnSearch = vi.fn()
    const mockOnViewDetails = vi.fn()

    render(
      <Layout>
        <div>
          <SearchBar onSearch={mockOnSearch} />
          <ProductCard product={mockProduct} onViewDetails={mockOnViewDetails} />
        </div>
      </Layout>
    )

    // Check skip links are present
    const skipToMain = screen.getByRole('link', { name: /skip to main content/i })
    const skipToNav = screen.getByRole('link', { name: /skip to navigation/i })
    expect(skipToMain).toBeInTheDocument()
    expect(skipToNav).toBeInTheDocument()

    // Test keyboard navigation through interactive elements
    await user.tab() // Skip link
    expect(skipToMain).toHaveFocus()

    await user.tab() // Skip to nav link
    expect(skipToNav).toHaveFocus()

    await user.tab() // Logo link
    const logoLink = screen.getByRole('link', { name: /sustainable products.*homepage/i })
    expect(logoLink).toHaveFocus()

    // Continue tabbing through navigation
    await user.tab() // Home link
    const homeLink = screen.getByRole('link', { name: /^home$/i })
    expect(homeLink).toHaveFocus()

    await user.tab() // Products link
    const productsLink = screen.getByRole('link', { name: /^products$/i })
    expect(productsLink).toHaveFocus()

    await user.tab() // About link
    const aboutLink = screen.getByRole('link', { name: /^about$/i })
    expect(aboutLink).toHaveFocus()

    await user.tab() // Contact link
    const contactLink = screen.getByRole('link', { name: /^contact$/i })
    expect(contactLink).toHaveFocus()

    await user.tab() // Mobile menu button (if visible)
    // Skip mobile menu button as it might not be visible in test environment

    await user.tab() // Search input
    const searchInput = screen.getByRole('textbox', { name: /search for sustainable products/i })
    expect(searchInput).toHaveFocus()

    await user.tab() // Product card button
    const viewDetailsButton = screen.getByRole('button', { name: /view details/i })
    expect(viewDetailsButton).toHaveFocus()
  })

  it('provides proper ARIA landmarks and structure', () => {
    const mockOnSearch = vi.fn()
    const mockOnViewDetails = vi.fn()

    render(
      <Layout>
        <div>
          <SearchBar onSearch={mockOnSearch} />
          <ProductCard product={mockProduct} onViewDetails={mockOnViewDetails} />
        </div>
      </Layout>
    )

    // Check for main landmark
    const main = screen.getByRole('main')
    expect(main).toBeInTheDocument()
    expect(main).toHaveAttribute('id', 'main-content')

    // Check for navigation landmark
    const nav = screen.getByRole('navigation', { name: /main navigation/i })
    expect(nav).toBeInTheDocument()

    // Check for article structure in product card
    const article = screen.getByRole('article')
    expect(article).toBeInTheDocument()
    expect(article).toHaveAttribute('aria-labelledby')
    expect(article).toHaveAttribute('aria-describedby')
  })

  it('provides comprehensive screen reader support', () => {
    const mockOnSearch = vi.fn()
    const mockOnViewDetails = vi.fn()

    render(
      <Layout>
        <div>
          <SearchBar onSearch={mockOnSearch} />
          <ProductCard product={mockProduct} onViewDetails={mockOnViewDetails} />
        </div>
      </Layout>
    )

    // Check for screen reader only content
    expect(screen.getByText('Eco-friendly features:')).toHaveClass('sr-only')
    expect(screen.getByText(/enter at least 2 characters/i)).toHaveClass('sr-only')

    // Check for proper labeling
    const searchInput = screen.getByRole('textbox')
    expect(searchInput).toHaveAttribute('aria-label', 'Search for sustainable products')
    expect(searchInput).toHaveAttribute('aria-describedby')

    const progressBar = screen.getByRole('progressbar')
    expect(progressBar).toHaveAttribute('aria-label', 'Sustainability score: 75 out of 100')
    expect(progressBar).toHaveAttribute('aria-valuenow', '75')
  })

  it('handles focus management correctly', async () => {
    const user = userEvent.setup()
    const mockOnSearch = vi.fn()
    const mockOnViewDetails = vi.fn()

    render(
      <Layout>
        <div>
          <SearchBar onSearch={mockOnSearch} />
          <ProductCard product={mockProduct} onViewDetails={mockOnViewDetails} />
        </div>
      </Layout>
    )

    // Test focus styles are applied
    const searchInput = screen.getByRole('textbox')
    await user.click(searchInput)
    expect(searchInput).toHaveFocus()

    const viewDetailsButton = screen.getByRole('button', { name: /view details/i })
    await user.tab()
    expect(viewDetailsButton).toHaveFocus()
    expect(viewDetailsButton).toHaveClass('focus:ring-2', 'focus:ring-primary-500')
  })
})