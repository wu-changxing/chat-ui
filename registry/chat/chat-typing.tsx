'use client'

import { cn } from '@/lib/utils'

interface ChatTypingProps {
  className?: string
}

export function ChatTyping({ className }: ChatTypingProps) {
  return (
    <div className={cn('flex gap-4 px-4 py-6 mx-auto max-w-3xl', className)}>
      {/* Avatar */}
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 text-white">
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
      </div>

      {/* Content */}
      <div className="flex-1 pt-1">
        <p className="mb-2 text-sm font-semibold text-neutral-900">Assistant</p>
        <div className="flex items-center gap-1">
          <span className="h-2 w-2 animate-bounce rounded-full bg-neutral-400 [animation-delay:-0.3s]" />
          <span className="h-2 w-2 animate-bounce rounded-full bg-neutral-400 [animation-delay:-0.15s]" />
          <span className="h-2 w-2 animate-bounce rounded-full bg-neutral-400" />
        </div>
      </div>
    </div>
  )
}
