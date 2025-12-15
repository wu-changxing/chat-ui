'use client'

import { useState, useCallback } from 'react'
import type { Message } from './types'

interface UseChatOptions {
  initialMessages?: Message[]
  onSend?: (message: string, messages: Message[]) => Promise<string> | string
}

interface UseChatReturn {
  messages: Message[]
  isLoading: boolean
  send: (content: string) => Promise<void>
  addMessage: (message: Omit<Message, 'id'>) => void
  setMessages: React.Dispatch<React.SetStateAction<Message[]>>
  clear: () => void
}

function generateId(): string {
  return Math.random().toString(36).substring(2, 9)
}

export function useChat(options: UseChatOptions = {}): UseChatReturn {
  const { initialMessages = [], onSend } = options
  const [messages, setMessages] = useState<Message[]>(initialMessages)
  const [isLoading, setIsLoading] = useState(false)

  const addMessage = useCallback((message: Omit<Message, 'id'>) => {
    const newMessage: Message = {
      ...message,
      id: generateId(),
      createdAt: message.createdAt ?? new Date(),
    }
    setMessages((prev) => [...prev, newMessage])
    return newMessage
  }, [])

  const send = useCallback(async (content: string) => {
    // Add user message
    const userMessage: Message = {
      id: generateId(),
      role: 'user',
      content,
      createdAt: new Date(),
    }
    setMessages((prev) => [...prev, userMessage])

    // If onSend handler provided, call it
    if (onSend) {
      setIsLoading(true)
      try {
        const response = await onSend(content, [...messages, userMessage])
        const assistantMessage: Message = {
          id: generateId(),
          role: 'assistant',
          content: response,
          createdAt: new Date(),
        }
        setMessages((prev) => [...prev, assistantMessage])
      } finally {
        setIsLoading(false)
      }
    }
  }, [messages, onSend])

  const clear = useCallback(() => {
    setMessages([])
  }, [])

  return {
    messages,
    isLoading,
    send,
    addMessage,
    setMessages,
    clear,
  }
}
