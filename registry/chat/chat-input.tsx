'use client'

import { useState, useRef, useCallback, KeyboardEvent } from 'react'
import { HiOutlineArrowUp } from 'react-icons/hi'
import { cn } from './utils'
import type { ChatInputProps } from './types'

export function ChatInput({
  onSend,
  isLoading = false,
  placeholder = 'Message...',
  hint,
  className,
}: ChatInputProps) {
  const [value, setValue] = useState('')
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  const handleSubmit = useCallback(() => {
    const trimmed = value.trim()
    if (!trimmed || isLoading) return

    onSend(trimmed)
    setValue('')

    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto'
    }
  }, [value, isLoading, onSend])

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSubmit()
    }
  }

  const handleInput = () => {
    const textarea = textareaRef.current
    if (textarea) {
      textarea.style.height = 'auto'
      textarea.style.height = `${Math.min(textarea.scrollHeight, 200)}px`
    }
  }

  const canSubmit = value.trim().length > 0 && !isLoading

  return (
    <div className={cn('px-4 py-3 sm:px-6 sm:py-4', className)}>
      <div className="mx-auto max-w-3xl">
        {/* Input container - ChatGPT style pill shape */}
        <div
          className={cn(
            'relative flex items-end gap-2',
            'rounded-[26px] border bg-white',
            'px-4 py-2.5 sm:px-5 sm:py-3',
            'shadow-chat-input',
            'transition-all duration-200 ease-chat',
            // Focus state
            'focus-within:shadow-chat-input-focus focus-within:border-gray-300',
            // Default border
            'border-gray-200'
          )}
        >
          {/* Textarea */}
          <textarea
            ref={textareaRef}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={handleKeyDown}
            onInput={handleInput}
            placeholder={placeholder}
            disabled={isLoading}
            rows={1}
            className={cn(
              'max-h-[200px] min-h-[24px] flex-1 resize-none',
              'bg-transparent text-[15px] leading-normal text-gray-900',
              'placeholder:text-gray-400',
              'focus:outline-none',
              'disabled:opacity-50 disabled:cursor-not-allowed',
              // Remove default scrollbar on textarea
              'scrollbar-none'
            )}
          />

          {/* Send button */}
          <button
            onClick={handleSubmit}
            disabled={!canSubmit}
            aria-label="Send message"
            className={cn(
              'flex shrink-0 items-center justify-center',
              'h-8 w-8 rounded-full',
              'transition-all duration-200 ease-chat',
              // Enabled state (black button like ChatGPT)
              canSubmit && 'bg-gray-900 text-white hover:bg-gray-700 active:scale-95',
              // Disabled state (subtle gray)
              !canSubmit && 'bg-gray-100 text-gray-400 cursor-not-allowed'
            )}
          >
            {isLoading ? (
              <LoadingSpinner />
            ) : (
              <HiOutlineArrowUp size={16} />
            )}
          </button>
        </div>

        {/* Optional hint text */}
        {hint && (
          <p className="mt-2 text-center text-xs text-gray-400">{hint}</p>
        )}
      </div>
    </div>
  )
}

function LoadingSpinner() {
  return (
    <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none">
      <circle
        className="opacity-25"
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        strokeWidth="3"
      />
      <path
        className="opacity-75"
        fill="currentColor"
        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
      />
    </svg>
  )
}
