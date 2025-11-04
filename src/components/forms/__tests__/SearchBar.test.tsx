// @ts-ignore - Test dependencies are available at runtime
import { describe, it, expect, beforeEach, vi } from 'vitest'
// @ts-ignore - Test dependencies are available at runtime
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
// @ts-ignore - Test dependencies are available at runtime
import userEvent from '@testing-library/user-event'
import { SearchBar } from '../SearchBar'

describe('SearchBar', () => {
  const mockOnSearch = vi.fn()

  beforeEach(() => {
    mockOnSearch.mockClear()
  })

  it('renders with proper accessibility attributes', () => {
    render(<SearchBar onSearch={mockOnSearch} />)

    const input = screen.getByRole('textbox', { name: /search for sustainable products/i })
    expect(input).toBeInTheDocument()
    expect(input).toHaveAttribute('aria-describedby', 'search-help')
    expect(input).toHaveAttribute('aria-invalid', 'false')

    // Check for hidden help text
    const helpText = screen.getByText(/enter at least 2 characters/i)
    expect(helpText).toHaveClass('sr-only')
  })

  it('shows error message with proper accessibility attributes', async () => {
    render(<SearchBar onSearch={mockOnSearch} />)

    const input = screen.getByRole('textbox')
    const form = input.closest('form')!

    // Submit empty form
    fireEvent.submit(form)

    await waitFor(() => {
      const errorMessage = screen.getByRole('alert')
      expect(errorMessage).toBeInTheDocument()
      expect(errorMessage).toHaveTextContent(/please enter a search term/i)

      expect(input).toHaveAttribute('aria-describedby', 'search-error')
      expect(input).toHaveAttribute('aria-invalid', 'true')
    })
  })

  it('validates minimum character length', async () => {
    const user = userEvent.setup()
    render(<SearchBar onSearch={mockOnSearch} />)

    const input = screen.getByRole('textbox')
    const form = input.closest('form')!

    // Enter single character
    await user.type(input, 'a')
    fireEvent.submit(form)

    await waitFor(() => {
      const errorMessage = screen.getByRole('alert')
      expect(errorMessage).toHaveTextContent(/search term must be at least 2 characters/i)
    })

    expect(mockOnSearch).not.toHaveBeenCalled()
  })

  it('calls onSearch with valid input', async () => {
    const user = userEvent.setup()
    render(<SearchBar onSearch={mockOnSearch} />)

    const input = screen.getByRole('textbox')
    const form = input.closest('form')!

    await user.type(input, 'sustainable products')
    fireEvent.submit(form)

    await waitFor(() => {
      expect(mockOnSearch).toHaveBeenCalledWith('sustainable products')
    })
  })

  it('clears error when user starts typing', async () => {
    const user = userEvent.setup()
    render(<SearchBar onSearch={mockOnSearch} />)

    const input = screen.getByRole('textbox')
    const form = input.closest('form')!

    // Trigger error
    fireEvent.submit(form)

    await waitFor(() => {
      expect(screen.getByRole('alert')).toBeInTheDocument()
    })

    // Start typing
    await user.type(input, 'a')

    await waitFor(() => {
      expect(screen.queryByRole('alert')).not.toBeInTheDocument()
      expect(input).toHaveAttribute('aria-invalid', 'false')
    })
  })
})