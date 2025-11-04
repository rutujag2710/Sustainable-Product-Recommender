// @ts-ignore - Test dependencies are available at runtime
import { describe, it, expect, beforeEach, vi } from 'vitest'
// @ts-ignore - Test dependencies are available at runtime
import { render } from '@testing-library/react'
import { useKeyboardNavigation } from '../useKeyboardNavigation'

// Simple renderHook implementation for testing
function renderHook<T>(hook: () => T) {
  let result: { current: T } = { current: undefined as any }
  function TestComponent() {
    result.current = hook()
    return null
  }
  const renderResult = render(<TestComponent />)
  return { 
    result,
    unmount: renderResult.unmount
  }
}

describe('useKeyboardNavigation', () => {
  const mockCallbacks = {
    onEscape: vi.fn(),
    onEnter: vi.fn(),
    onArrowUp: vi.fn(),
    onArrowDown: vi.fn(),
    onArrowLeft: vi.fn(),
    onArrowRight: vi.fn(),
    onHome: vi.fn(),
    onEnd: vi.fn(),
  }

  beforeEach(() => {
    Object.values(mockCallbacks).forEach(mock => mock.mockClear())
  })

  it('calls onEscape when Escape key is pressed and active', () => {
    renderHook(() => useKeyboardNavigation(true, mockCallbacks))

    const event = new KeyboardEvent('keydown', { key: 'Escape' })
    document.dispatchEvent(event)

    expect(mockCallbacks.onEscape).toHaveBeenCalled()
  })

  it('calls onEnter when Enter key is pressed and active', () => {
    renderHook(() => useKeyboardNavigation(true, mockCallbacks))

    const event = new KeyboardEvent('keydown', { key: 'Enter' })
    Object.defineProperty(event, 'target', { value: document.activeElement })
    document.dispatchEvent(event)

    expect(mockCallbacks.onEnter).toHaveBeenCalled()
  })

  it('calls arrow key callbacks when pressed and active', () => {
    renderHook(() => useKeyboardNavigation(true, mockCallbacks))

    // Test all arrow keys
    const keys = [
      { key: 'ArrowUp', callback: mockCallbacks.onArrowUp },
      { key: 'ArrowDown', callback: mockCallbacks.onArrowDown },
      { key: 'ArrowLeft', callback: mockCallbacks.onArrowLeft },
      { key: 'ArrowRight', callback: mockCallbacks.onArrowRight },
    ]

    keys.forEach(({ key, callback }) => {
      const event = new KeyboardEvent('keydown', { key })
      document.dispatchEvent(event)
      expect(callback).toHaveBeenCalled()
    })
  })

  it('calls Home and End callbacks when pressed and active', () => {
    renderHook(() => useKeyboardNavigation(true, mockCallbacks))

    const homeEvent = new KeyboardEvent('keydown', { key: 'Home' })
    document.dispatchEvent(homeEvent)
    expect(mockCallbacks.onHome).toHaveBeenCalled()

    const endEvent = new KeyboardEvent('keydown', { key: 'End' })
    document.dispatchEvent(endEvent)
    expect(mockCallbacks.onEnd).toHaveBeenCalled()
  })

  it('does not call callbacks when inactive', () => {
    renderHook(() => useKeyboardNavigation(false, mockCallbacks))

    const event = new KeyboardEvent('keydown', { key: 'Escape' })
    document.dispatchEvent(event)

    expect(mockCallbacks.onEscape).not.toHaveBeenCalled()
  })

  it('prevents default behavior for handled keys', () => {
    renderHook(() => useKeyboardNavigation(true, mockCallbacks))

    const event = new KeyboardEvent('keydown', { key: 'ArrowUp' })
    const preventDefaultSpy = vi.spyOn(event, 'preventDefault')
    
    document.dispatchEvent(event)

    expect(preventDefaultSpy).toHaveBeenCalled()
  })

  it('removes event listener when unmounted', () => {
    const addEventListenerSpy = vi.spyOn(document, 'addEventListener')
    const removeEventListenerSpy = vi.spyOn(document, 'removeEventListener')

    const { unmount } = renderHook(() => useKeyboardNavigation(true, mockCallbacks))

    expect(addEventListenerSpy).toHaveBeenCalledWith('keydown', expect.any(Function))

    unmount()

    expect(removeEventListenerSpy).toHaveBeenCalledWith('keydown', expect.any(Function))
  })
})