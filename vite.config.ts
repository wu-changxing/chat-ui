import { defineConfig } from 'vite'
import { resolve } from 'path'

export default defineConfig({
  build: {
    lib: {
      entry: resolve(__dirname, 'src/index.ts'),
      name: 'ChatUI',
      fileName: 'chat-ui'
    },
    rollupOptions: {
      external: [],
      output: {
        globals: {}
      }
    }
  }
})
