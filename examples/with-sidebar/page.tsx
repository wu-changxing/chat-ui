'use client'

import { useState } from 'react'
import { Chat, useChat, Message } from '@/components/chat'

interface Conversation {
  id: string
  title: string
  messages: Message[]
}

export default function ChatWithSidebar() {
  const [conversations, setConversations] = useState<Conversation[]>([
    { id: '1', title: 'First conversation', messages: [] },
  ])
  const [activeId, setActiveId] = useState('1')

  const activeConversation = conversations.find((c) => c.id === activeId)

  const { messages, isLoading, send, setMessages } = useChat({
    initialMessages: activeConversation?.messages || [],
    onSend: async (message) => {
      await new Promise((resolve) => setTimeout(resolve, 1000))
      return `You said: "${message}"\n\nThis is a demo response.`
    },
  })

  // Sync messages back to conversation
  const handleSend = async (content: string) => {
    await send(content)
    setConversations((prev) =>
      prev.map((c) =>
        c.id === activeId ? { ...c, messages } : c
      )
    )
  }

  const newConversation = () => {
    const id = Date.now().toString()
    setConversations((prev) => [
      ...prev,
      { id, title: 'New conversation', messages: [] },
    ])
    setActiveId(id)
    setMessages([])
  }

  const selectConversation = (id: string) => {
    const conv = conversations.find((c) => c.id === id)
    if (conv) {
      setActiveId(id)
      setMessages(conv.messages)
    }
  }

  return (
    <div className="flex h-screen">
      {/* Sidebar */}
      <aside className="w-64 bg-gray-900 text-white flex flex-col">
        <div className="p-4 border-b border-gray-700">
          <button
            onClick={newConversation}
            className="w-full flex items-center gap-2 px-4 py-3 rounded-lg border border-gray-600 hover:bg-gray-800 transition-colors"
          >
            <PlusIcon />
            New chat
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto p-2">
          {conversations.map((conv) => (
            <button
              key={conv.id}
              onClick={() => selectConversation(conv.id)}
              className={`w-full text-left px-4 py-3 rounded-lg mb-1 transition-colors ${
                conv.id === activeId
                  ? 'bg-gray-700'
                  : 'hover:bg-gray-800'
              }`}
            >
              <span className="text-sm truncate block">{conv.title}</span>
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-gray-700">
          <div className="flex items-center gap-3 px-2">
            <div className="w-8 h-8 rounded-full bg-gray-600 flex items-center justify-center text-sm">
              U
            </div>
            <span className="text-sm">User</span>
          </div>
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1">
        <Chat
          messages={messages}
          onSend={handleSend}
          isLoading={isLoading}
        />
      </main>
    </div>
  )
}

function PlusIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <path d="M12 5v14M5 12h14" />
    </svg>
  )
}
