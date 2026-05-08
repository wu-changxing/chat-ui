'use client'

import { cn } from './utils'
import { ChatMessages } from './chat-messages'
import { ChatInput } from './chat-input'
import { ChatTyping } from './chat-typing'
import { ChatEmptyState } from './chat-empty-state'
import type { ChatProps } from './types'

const DEFAULT_SUGGESTIONS = [
  'Explain how this works',
  'Write some example code',
  'Help me debug an issue',
]

export function Chat({
  messages,
  onSend,
  isLoading = false,
  placeholder = 'Send a message...',
  emptyStateTitle,
  emptyStateDescription,
  suggestions = DEFAULT_SUGGESTIONS,
  className,
}: ChatProps) {
  const isEmpty = messages.length === 0

  return (
    <div
      className={cn(
        'flex h-full flex-col bg-white',
        // Responsive container
        'relative overflow-hidden',
        className
      )}
    >
      {/* Messages area - takes remaining space */}
      <div className="relative flex-1 overflow-hidden">
        {isEmpty ? (
          <ChatEmptyState
            title={emptyStateTitle}
            description={emptyStateDescription}
            suggestions={suggestions}
            onSuggestionClick={onSend}
          />
        ) : (
          <>
            <ChatMessages messages={messages} />
            {isLoading && <ChatTyping />}
          </>
        )}
      </div>

      {/* Input area - fixed at bottom */}
      <div className="shrink-0 border-t border-gray-100 bg-white/80 backdrop-blur-xl">
        <ChatInput
          onSend={onSend}
          isLoading={isLoading}
          placeholder={placeholder}
        />
      </div>
    </div>
  )
}
