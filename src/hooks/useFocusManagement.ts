import { useEffect, useRef, useCallback } from 'react'

interface UseFocusManagementOptions {
  restoreFocus?: boolean
  trapFocus?: boolean
}

export function useFocusManagement(
  isActive: boolean,
  options: UseFocusManagementOptions = {}
) {
  const { restoreFocus = true, trapFocus = false } = options
  const previousActiveElement = useRef<HTMLElement | null>(null)
  const containerRef = useRef<HTMLElement>(null)

  // Store the previously focused element when becoming active
  useEffect(() => {
    if (isActive && restoreFocus) {
      previousActiveElement.current = document.activeElement as HTMLElement
    }
  }, [isActive, restoreFocus])

  // Restore focus when becoming inactive
  useEffect(() => {
    return () => {
      if (restoreFocus && previousActiveElement.current) {
        previousActiveElement.current.focus()
      }
    }
  }, [restoreFocus])

  // Focus trap implementation
  useEffect(() => {
    if (!isActive || !trapFocus || !containerRef.current) return

    const container = containerRef.current
    const focusableElements = container.querySelectorAll(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    )
    const firstElement = focusableElements[0] as HTMLElement
    const lastElement = focusableElements[focusableElements.length - 1] as HTMLElement

    const handleTabKey = (e: KeyboardEvent) => {
      if (e.key !== 'Tab') return

      if (e.shiftKey) {
        if (document.activeElement === firstElement) {
          e.preventDefault()
          lastElement?.focus()
        }
      } else {
        if (document.activeElement === lastElement) {
          e.preventDefault()
          firstElement?.focus()
        }
      }
    }

    container.addEventListener('keydown', handleTabKey)
    
    // Focus first element when trap becomes active
    if (firstElement) {
      firstElement.focus()
    }

    return () => {
      container.removeEventListener('keydown', handleTabKey)
    }
  }, [isActive, trapFocus])

  const focusFirst = useCallback(() => {
    if (!containerRef.current) return
    
    const firstFocusable = containerRef.current.querySelector(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    ) as HTMLElement
    
    firstFocusable?.focus()
  }, [])

  return {
    containerRef,
    focusFirst,
  }
}