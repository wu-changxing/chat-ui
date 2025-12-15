export interface Message {
  id: string
  role: 'user' | 'assistant' | 'system'
  content: string
  createdAt?: Date
}

export interface ChatProps {
  messages: Message[]
  onSend: (message: string) => void
  isLoading?: boolean
  placeholder?: string
  className?: string
  emptyStateTitle?: string
  emptyStateDescription?: string
  suggestions?: string[]
}

export interface ChatMessageProps {
  message: Message
  className?: string
}

export interface ChatInputProps {
  onSend: (message: string) => void
  isLoading?: boolean
  placeholder?: string
  className?: string
  hint?: string
}

export interface ChatMessagesProps {
  messages: Message[]
  className?: string
}

export interface ChatEmptyStateProps {
  title?: string
  description?: string
  suggestions?: string[]
  onSuggestionClick?: (suggestion: string) => void
  className?: string
}
