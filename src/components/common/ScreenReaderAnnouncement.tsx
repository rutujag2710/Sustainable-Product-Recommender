import React, { useEffect, useState } from 'react'

interface ScreenReaderAnnouncementProps {
  message: string
  priority?: 'polite' | 'assertive'
  clearAfter?: number
}

export function ScreenReaderAnnouncement({ 
  message, 
  priority = 'polite',
  clearAfter = 5000 
}: ScreenReaderAnnouncementProps) {
  const [announcement, setAnnouncement] = useState('')

  useEffect(() => {
    if (message) {
      setAnnouncement(message)
      
      if (clearAfter > 0) {
        const timer = setTimeout(() => {
          setAnnouncement('')
        }, clearAfter)
        
        return () => clearTimeout(timer)
      }
    }
  }, [message, clearAfter])

  if (!announcement) return null

  return (
    <div
      role="status"
      aria-live={priority}
      aria-atomic="true"
      className="sr-only"
    >
      {announcement}
    </div>
  )
}

// Hook for managing announcements
export function useScreenReaderAnnouncement() {
  const [message, setMessage] = useState('')
  const [priority, setPriority] = useState<'polite' | 'assertive'>('polite')

  const announce = (text: string, announcementPriority: 'polite' | 'assertive' = 'polite') => {
    setPriority(announcementPriority)
    setMessage(text)
  }

  const clear = () => {
    setMessage('')
  }

  return {
    message,
    priority,
    announce,
    clear,
    ScreenReaderAnnouncement: () => (
      <ScreenReaderAnnouncement message={message} priority={priority} />
    )
  }
}