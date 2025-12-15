#!/usr/bin/env node

const fs = require('fs')
const path = require('path')

const COMPONENTS = {
  chat: {
    name: 'chat',
    files: [
      'types.ts',
      'utils.ts',
      'chat-message.tsx',
      'chat-messages.tsx',
      'chat-input.tsx',
      'chat-typing.tsx',
      'chat-empty-state.tsx',
      'chat.tsx',
      'use-chat.ts',
      'index.ts',
    ],
    description: 'Complete chat UI components with empty state, typing indicator, and more',
  },
}

const COLORS = {
  reset: '\x1b[0m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  cyan: '\x1b[36m',
  dim: '\x1b[2m',
  bold: '\x1b[1m',
}

function log(message, color = '') {
  console.log(`${color}${message}${COLORS.reset}`)
}

function showHelp() {
  log('')
  log('  chat-ui', COLORS.bold)
  log('  Copy-paste chat components for React\n', COLORS.dim)
  log('  Usage:', COLORS.cyan)
  log('    npx @connectonion/chat-ui add        Add chat components')
  log('    npx @connectonion/chat-ui list       List available components')
  log('    npx @connectonion/chat-ui help       Show this help\n')
  log('  Options:', COLORS.cyan)
  log('    --path <path>    Target directory (default: ./components/chat)')
  log('    --force          Overwrite existing files\n')
  log('  Examples:', COLORS.cyan)
  log('    npx @connectonion/chat-ui add')
  log('    npx @connectonion/chat-ui add --path ./src/components/chat')
  log('    npx @connectonion/chat-ui add --force\n')
}

function listComponents() {
  log('\n  Available Components:\n', COLORS.cyan)
  for (const [key, component] of Object.entries(COMPONENTS)) {
    log(`  ${COLORS.green}${key}${COLORS.reset}`)
    log(`  ${component.description}`, COLORS.dim)
    log(`  Files: ${component.files.length} files\n`, COLORS.dim)
  }
}

function copyComponent(componentName, targetPath, force = false) {
  const component = COMPONENTS[componentName]
  if (!component) {
    log(`\n  Error: Component "${componentName}" not found.`, COLORS.yellow)
    listComponents()
    process.exit(1)
  }

  const registryPath = path.join(__dirname, '..', 'registry', componentName)
  const targetDir = path.resolve(process.cwd(), targetPath)

  if (fs.existsSync(targetDir) && !force) {
    const files = fs.readdirSync(targetDir)
    if (files.length > 0) {
      log(`\n  Warning: Directory ${targetPath} is not empty.`, COLORS.yellow)
      log('  Use --force to overwrite existing files.\n')
      process.exit(1)
    }
  }

  fs.mkdirSync(targetDir, { recursive: true })

  log(`\n  Copying ${component.name} components to ${targetPath}...\n`, COLORS.cyan)

  let copied = 0
  for (const file of component.files) {
    const sourcePath = path.join(registryPath, file)
    const destPath = path.join(targetDir, file)

    if (fs.existsSync(sourcePath)) {
      let content = fs.readFileSync(sourcePath, 'utf-8')

      // Update import paths - use local utils if copying utils.ts
      if (file === 'utils.ts') {
        // utils.ts stays as is
      } else {
        // Other files should import from local utils
        content = content.replace(
          /import { cn } from '@\/lib\/utils'/g,
          "import { cn } from './utils'"
        )
      }

      fs.writeFileSync(destPath, content)
      log(`  ${COLORS.green}✓${COLORS.reset} ${file}`)
      copied++
    } else {
      log(`  ${COLORS.yellow}⚠${COLORS.reset} ${file} not found`)
    }
  }

  log(`\n  ${COLORS.green}Done!${COLORS.reset} Copied ${copied} files.\n`)
  log('  Next steps:', COLORS.cyan)
  log('  1. Install peer dependencies:')
  log(`     ${COLORS.dim}npm install clsx tailwind-merge${COLORS.reset}\n`)
  log('  2. Import and use:')
  log(`     ${COLORS.dim}import { Chat, useChat } from '${targetPath.replace('./', '@/')}'${COLORS.reset}\n`)
}

const args = process.argv.slice(2)
const command = args[0]

let targetPath = './components/chat'
let force = false

for (let i = 0; i < args.length; i++) {
  if (args[i] === '--path' && args[i + 1]) {
    targetPath = args[i + 1]
    i++
  }
  if (args[i] === '--force') {
    force = true
  }
}

switch (command) {
  case 'add':
    const componentName = args[1] && !args[1].startsWith('-') ? args[1] : 'chat'
    copyComponent(componentName, targetPath, force)
    break
  case 'list':
    listComponents()
    break
  case 'help':
  case '--help':
  case '-h':
  case undefined:
    showHelp()
    break
  default:
    log(`\n  Error: Unknown command "${command}"`, COLORS.yellow)
    showHelp()
    process.exit(1)
}
