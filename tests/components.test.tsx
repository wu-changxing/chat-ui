import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Chat } from '../registry/chat/chat'
import { ChatMessage } from '../registry/chat/chat-message'
import { ChatInput } from '../registry/chat/chat-input'
import { ChatMessages } from '../registry/chat/chat-messages'
import { ChatTyping } from '../registry/chat/chat-typing'
import { ChatEmptyState } from '../registry/chat/chat-empty-state'
import type { Message } from '../registry/chat/types'

describe('ChatMessage', () => {
  it('renders user message with bubble style', () => {
    const message: Message = { id: '1', role: 'user', content: 'Hello world' }
    render(<ChatMessage message={message} />)

    expect(screen.getByText('Hello world')).toBeInTheDocument()
  })

  it('renders assistant message without bubble', () => {
    const message: Message = { id: '2', role: 'assistant', content: 'Hi there!' }
    render(<ChatMessage message={message} />)

    expect(screen.getByText('Hi there!')).toBeInTheDocument()
  })

  it('applies custom className', () => {
    const message: Message = { id: '1', role: 'user', content: 'Test' }
    const { container } = render(<ChatMessage message={message} className="custom-class" />)

    expect(container.firstChild).toHaveClass('custom-class')
  })
})

describe('ChatInput', () => {
  it('renders with placeholder', () => {
    render(<ChatInput onSend={() => {}} placeholder="Type here..." />)
    expect(screen.getByPlaceholderText('Type here...')).toBeInTheDocument()
  })

  it('calls onSend when clicking send button', async () => {
    const onSend = vi.fn()
    const user = userEvent.setup()

    render(<ChatInput onSend={onSend} />)

    const input = screen.getByRole('textbox')
    await user.type(input, 'Hello')
    await user.click(screen.getByRole('button', { name: /send/i }))

    expect(onSend).toHaveBeenCalledWith('Hello')
  })

  it('calls onSend when pressing Enter', async () => {
    const onSend = vi.fn()
    const user = userEvent.setup()

    render(<ChatInput onSend={onSend} />)

    const input = screen.getByRole('textbox')
    await user.type(input, 'Hello{enter}')

    expect(onSend).toHaveBeenCalledWith('Hello')
  })

  it('does not call onSend on Shift+Enter', async () => {
    const onSend = vi.fn()
    const user = userEvent.setup()

    render(<ChatInput onSend={onSend} />)

    const input = screen.getByRole('textbox')
    await user.type(input, 'Hello{shift>}{enter}{/shift}')

    expect(onSend).not.toHaveBeenCalled()
  })

  it('disables send when input is empty', () => {
    render(<ChatInput onSend={() => {}} />)
    expect(screen.getByRole('button', { name: /send/i })).toBeDisabled()
  })

  it('disables send when loading', async () => {
    const user = userEvent.setup()
    render(<ChatInput onSend={() => {}} isLoading />)

    const input = screen.getByRole('textbox')
    await user.type(input, 'Hello')

    expect(screen.getByRole('button', { name: /send/i })).toBeDisabled()
  })

  it('clears input after sending', async () => {
    const user = userEvent.setup()
    render(<ChatInput onSend={() => {}} />)

    const input = screen.getByRole('textbox')
    await user.type(input, 'Hello{enter}')

    expect(input).toHaveValue('')
  })

  it('renders hint text', () => {
    render(<ChatInput onSend={() => {}} hint="Press Enter to send" />)
    expect(screen.getByText('Press Enter to send')).toBeInTheDocument()
  })
})

describe('ChatMessages', () => {
  it('renders multiple messages', () => {
    const messages: Message[] = [
      { id: '1', role: 'user', content: 'First' },
      { id: '2', role: 'assistant', content: 'Second' },
      { id: '3', role: 'user', content: 'Third' },
    ]

    render(<ChatMessages messages={messages} />)

    expect(screen.getByText('First')).toBeInTheDocument()
    expect(screen.getByText('Second')).toBeInTheDocument()
    expect(screen.getByText('Third')).toBeInTheDocument()
  })

  it('renders empty when no messages', () => {
    const { container } = render(<ChatMessages messages={[]} />)
    expect(container.querySelector('[class*="overflow-y-auto"]')).toBeInTheDocument()
  })
})

describe('ChatTyping', () => {
  it('renders typing indicator', () => {
    const { container } = render(<ChatTyping />)
    expect(container.querySelectorAll('.animate-typing-dot')).toHaveLength(3)
  })

  it('applies custom className', () => {
    const { container } = render(<ChatTyping className="custom-typing" />)
    expect(container.firstChild).toHaveClass('custom-typing')
  })
})

describe('ChatEmptyState', () => {
  it('renders default title', () => {
    render(<ChatEmptyState />)
    expect(screen.getByText('How can I help you today?')).toBeInTheDocument()
  })

  it('renders custom title', () => {
    render(<ChatEmptyState title="Custom Title" />)
    expect(screen.getByText('Custom Title')).toBeInTheDocument()
  })

  it('renders description when provided', () => {
    render(<ChatEmptyState description="Some description" />)
    expect(screen.getByText('Some description')).toBeInTheDocument()
  })

  it('renders suggestions', () => {
    const suggestions = ['Suggest 1', 'Suggest 2', 'Suggest 3']
    render(<ChatEmptyState suggestions={suggestions} />)

    suggestions.forEach((suggestion) => {
      expect(screen.getByText(suggestion)).toBeInTheDocument()
    })
  })

  it('calls onSuggestionClick when clicking suggestion', async () => {
    const onSuggestionClick = vi.fn()
    const user = userEvent.setup()

    render(
      <ChatEmptyState
        suggestions={['Click me']}
        onSuggestionClick={onSuggestionClick}
      />
    )

    await user.click(screen.getByText('Click me'))
    expect(onSuggestionClick).toHaveBeenCalledWith('Click me')
  })
})

describe('Chat', () => {
  it('shows empty state when no messages', () => {
    render(<Chat messages={[]} onSend={() => {}} />)
    expect(screen.getByText('How can I help you today?')).toBeInTheDocument()
  })

  it('shows messages when provided', () => {
    const messages: Message[] = [
      { id: '1', role: 'user', content: 'Hello' },
      { id: '2', role: 'assistant', content: 'Hi!' },
    ]

    render(<Chat messages={messages} onSend={() => {}} />)

    expect(screen.getByText('Hello')).toBeInTheDocument()
    expect(screen.getByText('Hi!')).toBeInTheDocument()
  })

  it('shows typing indicator when loading', () => {
    const messages: Message[] = [
      { id: '1', role: 'user', content: 'Hello' },
    ]

    const { container } = render(<Chat messages={messages} onSend={() => {}} isLoading />)
    expect(container.querySelectorAll('.animate-typing-dot')).toHaveLength(3)
  })

  it('does not show typing indicator when not loading', () => {
    const messages: Message[] = [
      { id: '1', role: 'user', content: 'Hello' },
    ]

    const { container } = render(<Chat messages={messages} onSend={() => {}} isLoading={false} />)
    expect(container.querySelectorAll('.animate-typing-dot')).toHaveLength(0)
  })

  it('passes custom placeholder to input', () => {
    render(<Chat messages={[]} onSend={() => {}} placeholder="Custom placeholder" />)
    expect(screen.getByPlaceholderText('Custom placeholder')).toBeInTheDocument()
  })

  it('passes custom suggestions to empty state', () => {
    render(
      <Chat
        messages={[]}
        onSend={() => {}}
        suggestions={['Custom suggestion']}
      />
    )
    expect(screen.getByText('Custom suggestion')).toBeInTheDocument()
  })

  it('calls onSend when sending message', async () => {
    const onSend = vi.fn()
    const user = userEvent.setup()

    render(<Chat messages={[]} onSend={onSend} />)

    const input = screen.getByRole('textbox')
    await user.type(input, 'Hello{enter}')

    expect(onSend).toHaveBeenCalledWith('Hello')
  })

  it('calls onSend when clicking suggestion', async () => {
    const onSend = vi.fn()
    const user = userEvent.setup()

    render(
      <Chat
        messages={[]}
        onSend={onSend}
        suggestions={['Click me']}
      />
    )

    await user.click(screen.getByText('Click me'))
    expect(onSend).toHaveBeenCalledWith('Click me')
  })
})
