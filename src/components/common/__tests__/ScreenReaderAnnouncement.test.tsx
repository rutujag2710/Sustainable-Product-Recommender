import { render, screen, waitFor } from '@testing-library/react'
import { renderHook, act } from '@testing-library/react'
import { ScreenReaderAnnouncement, useScreenReaderAnnouncement } from '../ScreenReaderAnnouncement'

describe('ScreenReaderAnnouncement', () => {
  it('renders announcement with proper accessibility attributes', () => {
    render(<ScreenReaderAnnouncement message="Test announcement" />)
    
    const announcement = screen.getByRole('status')
    expect(announcement).toBeInTheDocument()
    expect(announcement).toHaveAttribute('aria-live', 'polite')
    expect(announcement).toHaveAttribute('aria-atomic', 'true')
    expect(announcement).toHaveClass('sr-only')
    expect(announcement).toHaveTextContent('Test announcement')
  })

  it('uses assertive priority when specified', () => {
    render(<ScreenReaderAnnouncement message="Urgent message" priority="assertive" />)
    
    const announcement = screen.getByRole('status')
    expect(announcement).toHaveAttribute('aria-live', 'assertive')
  })

  it('does not render when message is empty', () => {
    render(<ScreenReaderAnnouncement message="" />)
    
    expect(screen.queryByRole('status')).not.toBeInTheDocument()
  })

  it('clears message after specified time', async () => {
    const { rerender } = render(
      <ScreenReaderAnnouncement message="Test message" clearAfter={100} />
    )
    
    expect(screen.getByRole('status')).toBeInTheDocument()
    
    // Wait for clearAfter timeout
    await waitFor(
      () => {
        expect(screen.queryByRole('status')).not.toBeInTheDocument()
      },
      { timeout: 200 }
    )
  })

  it('does not clear message when clearAfter is 0', async () => {
    render(<ScreenReaderAnnouncement message="Persistent message" clearAfter={0} />)
    
    expect(screen.getByRole('status')).toBeInTheDocument()
    
    // Wait a bit to ensure it doesn't clear
    await new Promise(resolve => setTimeout(resolve, 100))
    expect(screen.getByRole('status')).toBeInTheDocument()
  })
})

describe('useScreenReaderAnnouncement', () => {
  it('provides announce function that sets message and priority', () => {
    const { result } = renderHook(() => useScreenReaderAnnouncement())
    
    expect(result.current.message).toBe('')
    expect(result.current.priority).toBe('polite')
    
    act(() => {
      result.current.announce('Test message', 'assertive')
    })
    
    expect(result.current.message).toBe('Test message')
    expect(result.current.priority).toBe('assertive')
  })

  it('defaults to polite priority when not specified', () => {
    const { result } = renderHook(() => useScreenReaderAnnouncement())
    
    act(() => {
      result.current.announce('Test message')
    })
    
    expect(result.current.priority).toBe('polite')
  })

  it('provides clear function that resets message', () => {
    const { result } = renderHook(() => useScreenReaderAnnouncement())
    
    act(() => {
      result.current.announce('Test message')
    })
    
    expect(result.current.message).toBe('Test message')
    
    act(() => {
      result.current.clear()
    })
    
    expect(result.current.message).toBe('')
  })

  it('provides ScreenReaderAnnouncement component', () => {
    const { result } = renderHook(() => useScreenReaderAnnouncement())
    
    act(() => {
      result.current.announce('Hook message')
    })
    
    const AnnouncementComponent = result.current.ScreenReaderAnnouncement
    render(<AnnouncementComponent />)
    
    const announcement = screen.getByRole('status')
    expect(announcement).toHaveTextContent('Hook message')
  })
})