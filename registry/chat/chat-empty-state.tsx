'use client'

import { cn } from '@/lib/utils'
import type { ChatEmptyStateProps } from './types'

export function ChatEmptyState({
  title = 'How can I help you?',
  description = "I'm your AI assistant. Ask me anything and I'll do my best to help.",
  suggestions = [],
  onSuggestionClick,
  className,
}: ChatEmptyStateProps) {
  return (
    <div
      className={cn(
        'flex flex-1 flex-col items-center justify-center p-8 text-center',
        className
      )}
    >
      {/* Icon */}
      <div className="mb-6 flex h-[72px] w-[72px] items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-500">
        <svg
          width="36"
          height="36"
          viewBox="0 0 24 24"
          fill="none"
          stroke="white"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
          <path d="M8 12h.01M12 12h.01M16 12h.01" />
        </svg>
      </div>

      {/* Title */}
      <h2 className="mb-2 text-2xl font-semibold text-neutral-900">{title}</h2>

      {/* Description */}
      <p className="max-w-md text-[15px] leading-relaxed text-neutral-500">
        {description}
      </p>

      {/* Suggestions */}
      {suggestions.length > 0 && (
        <div className="mt-8 flex flex-wrap justify-center gap-2">
          {suggestions.map((suggestion, index) => (
            <button
              key={index}
              onClick={() => onSuggestionClick?.(suggestion)}
              className="rounded-xl border border-neutral-200 bg-neutral-50 px-4 py-3 text-sm text-neutral-900 transition-all hover:border-neutral-900 hover:bg-white hover:shadow-sm active:scale-[0.98]"
            >
              {suggestion}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
