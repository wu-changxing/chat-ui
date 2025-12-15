'use client'

import { cn } from '@/lib/utils'
import type { ChatMessageProps } from './types'

export function ChatMessage({ message, className }: ChatMessageProps) {
  const isUser = message.role === 'user'

  return (
    <div
      className={cn(
        'flex gap-4 px-4 py-6 mx-auto max-w-3xl animate-in fade-in slide-in-from-bottom-2 duration-300',
        className
      )}
    >
      {/* Avatar */}
      <div
        className={cn(
          'flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-semibold text-white',
          isUser
            ? 'bg-neutral-900'
            : 'bg-gradient-to-br from-indigo-500 to-purple-500'
        )}
      >
        {isUser ? (
          'U'
        ) : (
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
        )}
      </div>

      {/* Content */}
      <div className="flex-1 space-y-1.5 overflow-hidden pt-1">
        <p className="text-sm font-semibold text-neutral-900">
          {isUser ? 'You' : 'Assistant'}
        </p>
        <div className="text-[15px] leading-7 text-neutral-900 whitespace-pre-wrap break-words">
          {message.content}
        </div>
      </div>
    </div>
  )
}
