'use client'

import { HiOutlineSparkles } from 'react-icons/hi'
import { cn } from './utils'
import type { ChatEmptyStateProps } from './types'

export function ChatEmptyState({
  title = 'How can I help you today?',
  description,
  suggestions = [],
  onSuggestionClick,
  className,
}: ChatEmptyStateProps) {
  return (
    <div
      className={cn(
        'flex h-full flex-col items-center justify-center',
        'px-4 py-8 sm:px-6',
        'animate-fade-in',
        className
      )}
    >
      {/* Logo/Icon - ChatGPT style centered icon */}
      <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-full bg-gray-100 sm:h-14 sm:w-14">
        <HiOutlineSparkles size={24} color="#4b5563" />
      </div>

      {/* Title - Large and prominent */}
      <h1 className="mb-2 text-center text-2xl font-semibold tracking-tight text-gray-900 sm:text-3xl">
        {title}
      </h1>

      {/* Description - Subtle supporting text */}
      {description && (
        <p className="mb-8 max-w-sm text-center text-base text-gray-500 sm:max-w-md">
          {description}
        </p>
      )}

      {/* Suggestions - Grid layout on larger screens */}
      {suggestions.length > 0 && (
        <div className="mt-4 flex w-full max-w-2xl flex-wrap justify-center gap-2 sm:gap-3">
          {suggestions.map((suggestion, index) => (
            <button
              key={index}
              onClick={() => onSuggestionClick?.(suggestion)}
              className={cn(
                // Base styles
                'rounded-full border bg-white px-4 py-2.5',
                'text-sm text-gray-700',
                // Shadow and transitions
                'shadow-suggestion',
                'transition-all duration-200 ease-chat',
                // Hover state
                'hover:border-gray-300 hover:bg-gray-50 hover:shadow-suggestion-hover',
                // Active state
                'active:scale-[0.98]',
                // Focus state for accessibility
                'focus:outline-none focus:ring-2 focus:ring-gray-200 focus:ring-offset-1',
                // Default border
                'border-gray-200'
              )}
            >
              {suggestion}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
