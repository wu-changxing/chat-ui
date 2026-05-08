/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
    "./registry/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Chat-specific semantic colors
        chat: {
          bg: 'var(--chat-bg, #ffffff)',
          'bg-secondary': 'var(--chat-bg-secondary, #f9fafb)',
          border: 'var(--chat-border, #e5e7eb)',
          'border-focus': 'var(--chat-border-focus, #9ca3af)',
        },
        // User message bubble
        user: {
          bg: 'var(--user-bg, #f3f4f6)',
          text: 'var(--user-text, #111827)',
        },
        // Assistant message
        assistant: {
          text: 'var(--assistant-text, #111827)',
        },
      },
      animation: {
        'message-in': 'message-in 0.3s ease-out',
        'fade-in': 'fade-in 0.2s ease-out',
        'slide-up': 'slide-up 0.3s ease-out',
        'typing-dot': 'typing-dot 1.4s infinite',
        'pulse-subtle': 'pulse-subtle 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        'message-in': {
          '0%': {
            opacity: '0',
            transform: 'translateY(10px)'
          },
          '100%': {
            opacity: '1',
            transform: 'translateY(0)'
          },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'slide-up': {
          '0%': {
            opacity: '0',
            transform: 'translateY(20px)'
          },
          '100%': {
            opacity: '1',
            transform: 'translateY(0)'
          },
        },
        'typing-dot': {
          '0%, 60%, 100%': {
            opacity: '0.3',
            transform: 'scale(1)',
          },
          '30%': {
            opacity: '1',
            transform: 'scale(1.2)',
          },
        },
        'pulse-subtle': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.7' },
        },
      },
      boxShadow: {
        'chat-input': '0 0 0 1px rgba(0, 0, 0, 0.05), 0 1px 3px rgba(0, 0, 0, 0.1), 0 1px 2px rgba(0, 0, 0, 0.06)',
        'chat-input-focus': '0 0 0 2px rgba(0, 0, 0, 0.05), 0 4px 6px rgba(0, 0, 0, 0.1)',
        'suggestion': '0 1px 2px rgba(0, 0, 0, 0.05)',
        'suggestion-hover': '0 2px 8px rgba(0, 0, 0, 0.08)',
      },
      transitionTimingFunction: {
        'chat': 'cubic-bezier(0.4, 0, 0.2, 1)',
      },
    },
  },
  plugins: [],
}
