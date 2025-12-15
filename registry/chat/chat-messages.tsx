'use client'

import { useEffect, useRef } from 'react'
import { cn } from '@/lib/utils'
import { ChatMessage } from './chat-message'
import type { ChatMessagesProps } from './types'

export function ChatMessages({ messages, className }: ChatMessagesProps) {
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages])

  return (
    <div
      ref={scrollRef}
      className={cn('flex-1 overflow-y-auto py-4', className)}
    >
      {messages.map((message) => (
        <ChatMessage key={message.id} message={message} />
      ))}
    </div>
  )
}
