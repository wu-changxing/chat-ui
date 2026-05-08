'use client'

import { cn } from './utils'

interface ChatTypingProps {
  className?: string
}

export function ChatTyping({ className }: ChatTypingProps) {
  return (
    <div className={cn('px-4 py-3 sm:px-6', className)}>
      <div className="mx-auto max-w-3xl">
        <div className="flex items-center gap-1.5">
          {/* Three animated dots - smoother wave animation */}
          <span
            className="h-2 w-2 rounded-full bg-gray-400 animate-typing-dot"
            style={{ animationDelay: '0ms' }}
          />
          <span
            className="h-2 w-2 rounded-full bg-gray-400 animate-typing-dot"
            style={{ animationDelay: '200ms' }}
          />
          <span
            className="h-2 w-2 rounded-full bg-gray-400 animate-typing-dot"
            style={{ animationDelay: '400ms' }}
          />
        </div>
      </div>
    </div>
  )
}
