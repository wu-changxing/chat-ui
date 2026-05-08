'use client'

import { Chat, useChat } from '../registry/chat'

const SUGGESTIONS = [
  'Explain how to use chat-ui',
  'Write a React component',
  'Help me debug my code',
]

function App() {
  const { messages, isLoading, send } = useChat({
    onSend: async (message) => {
      // Simulate API response
      await new Promise((r) => setTimeout(r, 1000))
      return generateResponse(message)
    },
  })

  return (
    <div className="h-screen bg-white">
      <Chat
        messages={messages}
        onSend={send}
        isLoading={isLoading}
        suggestions={SUGGESTIONS}
        emptyStateTitle="How can I help you?"
        emptyStateDescription="I'm your AI assistant. Ask me anything and I'll do my best to help."
      />
    </div>
  )
}

function generateResponse(input: string): string {
  const lower = input.toLowerCase()

  if (lower.includes('explain') || lower.includes('chat-ui') || lower.includes('how to use')) {
    return `chat-ui is a copy-paste chat UI library for React, inspired by shadcn/ui.

Instead of installing it as a dependency, you copy the source code directly into your project. This gives you full ownership and customization ability.

Quick start:
1. Run: npx @connectonion/chat-ui add
2. Import: import { Chat, useChat } from './components/chat'
3. Use the components in your app

The code is yours to modify however you want!`
  }

  if (lower.includes('react') || lower.includes('component')) {
    return `Here's a simple React component example:

\`\`\`jsx
function Greeting({ name }) {
  return (
    <div className="p-4 rounded-lg bg-gray-100">
      <h2 className="text-xl font-bold">
        Hello, {name}!
      </h2>
    </div>
  );
}
\`\`\`

This component takes a "name" prop and displays a greeting.`
  }

  if (lower.includes('debug') || lower.includes('error')) {
    return `I'd be happy to help debug your code! Please share:

1. The code that's causing issues
2. The error message (if any)
3. What you expected to happen
4. What actually happened`
  }

  return `Thanks for your message! You said: "${input}"

This is a demo of the chat-ui component library. In a real app, this would connect to your AI backend.`
}

export default App
