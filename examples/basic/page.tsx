'use client'

import { Chat, useChat } from '@/components/chat'

export default function ChatPage() {
  const { messages, isLoading, send } = useChat({
    onSend: async (message) => {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000))
      return `You said: "${message}"\n\nThis is a demo response.`
    },
  })

  return (
    <main className="h-screen">
      <Chat
        messages={messages}
        onSend={send}
        isLoading={isLoading}
        placeholder="Ask me anything..."
      />
    </main>
  )
}
