import { render, screen } from '@testing-library/react'
import { SkipLink } from '../SkipLink'

describe('SkipLink', () => {
  it('renders with correct href and content', () => {
    render(<SkipLink href="#main-content">Skip to main content</SkipLink>)
    
    const link = screen.getByRole('link', { name: /skip to main content/i })
    expect(link).toBeInTheDocument()
    expect(link).toHaveAttribute('href', '#main-content')
  })

  it('has screen reader only class by default', () => {
    render(<SkipLink href="#main-content">Skip to main content</SkipLink>)
    
    const link = screen.getByRole('link')
    expect(link).toHaveClass('sr-only')
    expect(link).toHaveClass('focus:not-sr-only')
  })

  it('has proper focus styles', () => {
    render(<SkipLink href="#main-content">Skip to main content</SkipLink>)
    
    const link = screen.getByRole('link')
    expect(link).toHaveClass(
      'focus:absolute',
      'focus:top-4',
      'focus:left-4',
      'focus:z-50',
      'bg-primary-600',
      'text-white',
      'focus:outline-none',
      'focus:ring-2',
      'focus:ring-primary-500'
    )
  })

  it('accepts custom className', () => {
    render(
      <SkipLink href="#main-content" className="custom-class">
        Skip to main content
      </SkipLink>
    )
    
    const link = screen.getByRole('link')
    expect(link).toHaveClass('custom-class')
  })

  it('renders children correctly', () => {
    render(
      <SkipLink href="#navigation">
        <span>Skip to navigation</span>
      </SkipLink>
    )
    
    expect(screen.getByText('Skip to navigation')).toBeInTheDocument()
  })
})