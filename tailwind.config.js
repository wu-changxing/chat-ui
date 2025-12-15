/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./src/**/*.{js,ts}",
  ],
  theme: {
    extend: {
      colors: {
        chat: {
          bg: 'var(--chat-bg, #ffffff)',
          border: 'var(--chat-border, #e5e7eb)',
          user: 'var(--chat-user-bg, #3b82f6)',
          assistant: 'var(--chat-assistant-bg, #f3f4f6)',
          input: 'var(--chat-input-bg, #ffffff)',
        }
      }
    },
  },
  plugins: [],
}
