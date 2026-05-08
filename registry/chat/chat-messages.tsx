'use client'

import { useEffect, useRef } from 'react'
import { cn } from './utils'
import { ChatMessage } from './chat-message'
import type { ChatMessagesProps } from './types'

export function ChatMessages({ messages, className }: ChatMessagesProps) {
  const scrollRef = useRef<HTMLDivElement>(null)
  const bottomRef = useRef<HTMLDivElement>(null)

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    if (bottomRef.current && typeof bottomRef.current.scrollIntoView === 'function') {
      bottomRef.current.scrollIntoView({ behavior: 'smooth', block: 'end' })
    }
  }, [messages])

  return (
    <div
      ref={scrollRef}
      className={cn(
        'h-full overflow-y-auto',
        // Custom scrollbar styling
        'scrollbar-thin scrollbar-track-transparent scrollbar-thumb-gray-300 hover:scrollbar-thumb-gray-400',
        // Smooth scroll behavior
        'scroll-smooth',
        className
      )}
    >
      {/* Top padding for visual breathing room */}
      <div className="pt-4 sm:pt-8" />

      {/* Message list */}
      <div className="space-y-1">
        {messages.map((message) => (
          <ChatMessage key={message.id} message={message} />
        ))}
      </div>

      {/* Bottom padding and scroll anchor */}
      <div ref={bottomRef} className="pb-4 sm:pb-6" />
    </div>
  )
}
