'use client'

import { cn } from './utils'
import type { ChatMessageProps } from './types'

export function ChatMessage({ message, className }: ChatMessageProps) {
  const isUser = message.role === 'user'

  return (
    <div
      className={cn(
        'animate-message-in px-4 py-2 sm:px-6',
        className
      )}
    >
      <div className="mx-auto max-w-3xl">
        {isUser ? (
          // User message - right-aligned bubble (ChatGPT style)
          <div className="flex justify-end">
            <div
              className={cn(
                'max-w-[85%] rounded-3xl px-4 py-2.5',
                'bg-gray-100 text-gray-900',
                // Responsive padding
                'sm:px-5 sm:py-3'
              )}
            >
              <p className="text-[15px] leading-relaxed whitespace-pre-wrap break-words">
                {message.content}
              </p>
            </div>
          </div>
        ) : (
          // Assistant message - left-aligned, clean text (ChatGPT style)
          <div className="pr-8 sm:pr-16">
            <div className="prose prose-gray max-w-none">
              <p className="text-[15px] leading-relaxed text-gray-900 whitespace-pre-wrap break-words m-0">
                {message.content}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
