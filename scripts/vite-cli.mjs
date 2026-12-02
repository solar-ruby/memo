import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { build, createServer, preview } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from 'tailwindcss'
import autoprefixer from 'autoprefixer'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const projectRoot = path.resolve(__dirname, '..')
const mode = process.argv[2] || 'dev'

const sharedConfig = {
  root: projectRoot,
  base: './',
  configFile: false,
  plugins: [react()],
  css: {
    postcss: {
      plugins: [
        tailwindcss(path.join(projectRoot, 'tailwind.config.js')),
        autoprefixer(),
      ],
    },
  },
  server: {
    host: '127.0.0.1',
    port: 3000,
    open: false,
  },
}

if (mode === 'build') {
  await build(sharedConfig)
} else if (mode === 'preview') {
  const server = await preview({
    ...sharedConfig,
    preview: {
      host: '127.0.0.1',
      port: 4173,
      open: false,
    },
  })
  server.printUrls()
} else {
  const server = await createServer(sharedConfig)
  await server.listen()
  server.printUrls()
}
