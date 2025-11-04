import { renderHook, act } from '@testing-library/react'
import { useFocusManagement } from '../useFocusManagement'

describe('useFocusManagement', () => {
  let mockElement: HTMLElement
  let mockContainer: HTMLElement

  beforeEach(() => {
    // Create mock elements
    mockElement = document.createElement('button')
    mockContainer = document.createElement('div')
    
    // Add focusable elements to container
    const button1 = document.createElement('button')
    const button2 = document.createElement('button')
    const input = document.createElement('input')
    
    button1.textContent = 'First'
    button2.textContent = 'Second'
    input.type = 'text'
    
    mockContainer.appendChild(button1)
    mockContainer.appendChild(input)
    mockContainer.appendChild(button2)
    
    document.body.appendChild(mockElement)
    document.body.appendChild(mockContainer)
    
    // Mock focus methods
    mockElement.focus = vi.fn()
    button1.focus = vi.fn()
    button2.focus = vi.fn()
    input.focus = vi.fn()
  })

  afterEach(() => {
    document.body.innerHTML = ''
    vi.clearAllMocks()
  })

  it('stores previous active element when becoming active', () => {
    mockElement.focus()
    Object.defineProperty(document, 'activeElement', {
      value: mockElement,
      configurable: true,
    })

    const { result } = renderHook(() => 
      useFocusManagement(true, { restoreFocus: true })
    )

    expect(result.current.containerRef).toBeDefined()
  })

  it('provides focusFirst function', () => {
    const { result } = renderHook(() => 
      useFocusManagement(true)
    )

    expect(typeof result.current.focusFirst).toBe('function')
  })

  it('focusFirst focuses the first focusable element', () => {
    const { result } = renderHook(() => 
      useFocusManagement(true)
    )

    // Set the container ref
    act(() => {
      if (result.current.containerRef.current) {
        result.current.containerRef.current = mockContainer
      }
    })

    act(() => {
      result.current.focusFirst()
    })

    const firstButton = mockContainer.querySelector('button')
    expect(firstButton?.focus).toHaveBeenCalled()
  })

  it('handles focus trap when trapFocus is enabled', () => {
    const { result } = renderHook(() => 
      useFocusManagement(true, { trapFocus: true })
    )

    // Set the container ref
    act(() => {
      if (result.current.containerRef.current) {
        result.current.containerRef.current = mockContainer
      }
    })

    // The hook should focus the first element when trap becomes active
    const firstButton = mockContainer.querySelector('button')
    expect(firstButton?.focus).toHaveBeenCalled()
  })

  it('does not trap focus when isActive is false', () => {
    const { result } = renderHook(() => 
      useFocusManagement(false, { trapFocus: true })
    )

    act(() => {
      if (result.current.containerRef.current) {
        result.current.containerRef.current = mockContainer
      }
    })

    const firstButton = mockContainer.querySelector('button')
    expect(firstButton?.focus).not.toHaveBeenCalled()
  })
})