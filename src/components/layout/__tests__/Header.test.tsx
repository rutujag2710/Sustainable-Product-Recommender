import { render, screen } from '@testing-library/react'
import { Header } from '../Header'

// Mock the hooks
vi.mock('@/hooks', () => ({
  useFocusManagement: () => ({ containerRef: { current: null } }),
  useKeyboardNavigation: () => {},
}))

describe('Header', () => {
  it('renders navigation with proper accessibility attributes', () => {
    render(<Header />)
    
    // Check for main navigation
    const nav = screen.getByRole('navigation', { name: /main navigation/i })
    expect(nav).toBeInTheDocument()
    
    // Check for navigation links
    expect(screen.getByRole('link', { name: /home/i })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /products/i })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /about/i })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /contact/i })).toBeInTheDocument()
  })

  it('has accessible logo with proper aria-label', () => {
    render(<Header />)
    
    const logoLink = screen.getByRole('link', { name: /sustainable products.*homepage/i })
    expect(logoLink).toBeInTheDocument()
    
    const logoImage = screen.getByRole('img', { name: /sustainable products logo/i })
    expect(logoImage).toBeInTheDocument()
  })

  it('has accessible mobile menu button', () => {
    render(<Header />)
    
    const menuButton = screen.getByRole('button', { name: /open main menu/i })
    expect(menuButton).toBeInTheDocument()
    expect(menuButton).toHaveAttribute('aria-expanded', 'false')
    expect(menuButton).toHaveAttribute('aria-controls', 'mobile-menu')
  })

  it('has proper focus management attributes', () => {
    render(<Header />)
    
    // Check that navigation links have focus styles
    const homeLink = screen.getByRole('link', { name: /home/i })
    expect(homeLink).toHaveClass('focus:outline-none', 'focus:ring-2', 'focus:ring-primary-500')
  })
})