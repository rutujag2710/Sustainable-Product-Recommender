// @ts-ignore - Test dependencies are available at runtime
import { describe, it, expect, beforeEach, vi } from 'vitest'
// @ts-ignore - Test dependencies are available at runtime
import { render, screen } from '@testing-library/react'
// @ts-ignore - Test dependencies are available at runtime
import userEvent from '@testing-library/user-event'
import { ProductCard } from '../ProductCard'
import { Product } from '@/types'

const mockProduct: Product = {
  id: '1',
  name: 'Eco-Friendly Water Bottle',
  description: 'A sustainable water bottle made from recycled materials',
  image: '/images/water-bottle.jpg',
  sustainabilityScore: 85,
  ecoTags: [
    { id: '1', name: 'Recyclable', color: '#22c55e' },
    { id: '2', name: 'BPA-Free', color: '#3b82f6' },
    { id: '3', name: 'Eco-friendly', color: '#10b981' },
    { id: '4', name: 'Organic', color: '#8b5cf6' },
  ],
  category: 'Kitchen',
  brand: 'EcoLife',
  price: 24.99,
  environmentalImpact: {
    co2Emissions: 2.1,
    recyclablePercentage: 95,
    organicPercentage: 80,
  },
}

describe('ProductCard', () => {
  const mockOnViewDetails = vi.fn()

  beforeEach(() => {
    mockOnViewDetails.mockClear()
  })

  it('renders with proper accessibility structure', () => {
    render(<ProductCard product={mockProduct} onViewDetails={mockOnViewDetails} />)
    
    // Check article role and labeling
    const article = screen.getByRole('article')
    expect(article).toBeInTheDocument()
    expect(article).toHaveAttribute('aria-labelledby', 'product-name-1')
    expect(article).toHaveAttribute('aria-describedby', 'product-score-1 product-tags-1')
  })

  it('has accessible product image', () => {
    render(<ProductCard product={mockProduct} onViewDetails={mockOnViewDetails} />)
    
    const image = screen.getByRole('img')
    expect(image).toHaveAttribute('alt', 'Eco-Friendly Water Bottle - sustainable product')
  })

  it('has accessible sustainability score', () => {
    render(<ProductCard product={mockProduct} onViewDetails={mockOnViewDetails} />)
    
    const progressBar = screen.getByRole('progressbar')
    expect(progressBar).toHaveAttribute('aria-valuenow', '85')
    expect(progressBar).toHaveAttribute('aria-valuemin', '0')
    expect(progressBar).toHaveAttribute('aria-valuemax', '100')
    expect(progressBar).toHaveAttribute('aria-label', 'Sustainability score: 85 out of 100')
  })

  it('has accessible price information', () => {
    render(<ProductCard product={mockProduct} onViewDetails={mockOnViewDetails} />)
    
    const price = screen.getByText('$24.99')
    expect(price).toHaveAttribute('aria-label', 'Price: $24.99')
  })

  it('has accessible eco tags with screen reader context', () => {
    render(<ProductCard product={mockProduct} onViewDetails={mockOnViewDetails} />)
    
    // Check for screen reader context
    expect(screen.getByText('Eco-friendly features:')).toHaveClass('sr-only')
    
    // Check individual tags have aria-labels
    const recyclableTag = screen.getByText('Recyclable')
    expect(recyclableTag.closest('[aria-label]')).toHaveAttribute('aria-label', 'Eco tag: Recyclable')
    
    // Check overflow indicator
    const overflowTag = screen.getByText('+1')
    expect(overflowTag.closest('[aria-label]')).toHaveAttribute('aria-label', '1 more eco-friendly features')
  })

  it('has accessible view details button', () => {
    render(<ProductCard product={mockProduct} onViewDetails={mockOnViewDetails} />)
    
    const button = screen.getByRole('button', { name: /view details/i })
    expect(button).toBeInTheDocument()
    expect(button).toHaveAttribute('aria-describedby', 'product-name-1')
    expect(button).toHaveClass('focus:ring-2', 'focus:ring-primary-500')
  })

  it('calls onViewDetails when button is clicked', async () => {
    const user = userEvent.setup()
    render(<ProductCard product={mockProduct} onViewDetails={mockOnViewDetails} />)
    
    const button = screen.getByRole('button', { name: /view details/i })
    await user.click(button)
    
    expect(mockOnViewDetails).toHaveBeenCalledWith('1')
  })

  it('supports keyboard navigation', async () => {
    const user = userEvent.setup()
    render(<ProductCard product={mockProduct} onViewDetails={mockOnViewDetails} />)
    
    const button = screen.getByRole('button', { name: /view details/i })
    
    // Tab to button and press Enter
    await user.tab()
    expect(button).toHaveFocus()
    
    await user.keyboard('{Enter}')
    expect(mockOnViewDetails).toHaveBeenCalledWith('1')
  })
})