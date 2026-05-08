import { describe, it, expect, vi } from 'vitest'
import { renderHook, act, waitFor } from '@testing-library/react'
import { useChat } from '../registry/chat/use-chat'

describe('useChat', () => {
  it('initializes with empty messages by default', () => {
    const { result } = renderHook(() => useChat())
    expect(result.current.messages).toEqual([])
    expect(result.current.isLoading).toBe(false)
  })

  it('initializes with provided messages', () => {
    const initialMessages = [
      { id: '1', role: 'user' as const, content: 'Hello' },
      { id: '2', role: 'assistant' as const, content: 'Hi there!' },
    ]
    const { result } = renderHook(() => useChat({ initialMessages }))
    expect(result.current.messages).toEqual(initialMessages)
  })

  it('adds a message with addMessage', () => {
    const { result } = renderHook(() => useChat())

    act(() => {
      result.current.addMessage({ role: 'user', content: 'Hello' })
    })

    expect(result.current.messages).toHaveLength(1)
    expect(result.current.messages[0].role).toBe('user')
    expect(result.current.messages[0].content).toBe('Hello')
    expect(result.current.messages[0].id).toBeDefined()
    expect(result.current.messages[0].createdAt).toBeDefined()
  })

  it('clears messages with clear', () => {
    const initialMessages = [
      { id: '1', role: 'user' as const, content: 'Hello' },
    ]
    const { result } = renderHook(() => useChat({ initialMessages }))

    expect(result.current.messages).toHaveLength(1)

    act(() => {
      result.current.clear()
    })

    expect(result.current.messages).toEqual([])
  })

  it('sends a message and adds user message', async () => {
    const { result } = renderHook(() => useChat())

    await act(async () => {
      await result.current.send('Hello')
    })

    expect(result.current.messages).toHaveLength(1)
    expect(result.current.messages[0].role).toBe('user')
    expect(result.current.messages[0].content).toBe('Hello')
  })

  it('calls onSend handler and adds assistant response', async () => {
    const onSend = vi.fn().mockResolvedValue('Hello back!')
    const { result } = renderHook(() => useChat({ onSend }))

    await act(async () => {
      await result.current.send('Hello')
    })

    expect(onSend).toHaveBeenCalledTimes(1)
    expect(result.current.messages).toHaveLength(2)
    expect(result.current.messages[0].role).toBe('user')
    expect(result.current.messages[1].role).toBe('assistant')
    expect(result.current.messages[1].content).toBe('Hello back!')
  })

  it('sets isLoading during async onSend', async () => {
    let resolvePromise: (value: string) => void
    const onSend = vi.fn().mockImplementation(() => {
      return new Promise<string>((resolve) => {
        resolvePromise = resolve
      })
    })

    const { result } = renderHook(() => useChat({ onSend }))

    let sendPromise: Promise<void>
    act(() => {
      sendPromise = result.current.send('Hello')
    })

    await waitFor(() => {
      expect(result.current.isLoading).toBe(true)
    })

    await act(async () => {
      resolvePromise!('Response')
      await sendPromise
    })

    expect(result.current.isLoading).toBe(false)
  })

  it('handles sync onSend handler', async () => {
    const onSend = vi.fn().mockReturnValue('Sync response')
    const { result } = renderHook(() => useChat({ onSend }))

    await act(async () => {
      await result.current.send('Hello')
    })

    expect(result.current.messages).toHaveLength(2)
    expect(result.current.messages[1].content).toBe('Sync response')
  })

  it('allows setting messages directly', () => {
    const { result } = renderHook(() => useChat())

    act(() => {
      result.current.setMessages([
        { id: '1', role: 'system', content: 'You are helpful' },
      ])
    })

    expect(result.current.messages).toHaveLength(1)
    expect(result.current.messages[0].role).toBe('system')
  })
})
