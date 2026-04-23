import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { writeFileSync, mkdirSync } from 'fs'
import { resolve } from 'path'
import type { Plugin } from 'vite'

function saveJsonPlugin(): Plugin {
  return {
    name: 'save-json',
    configureServer(server) {
      server.middlewares.use('/api/save-json', (req, res) => {
        if (req.method !== 'POST') {
          res.statusCode = 405
          res.end('Method Not Allowed')
          return
        }
        let body = ''
        req.on('data', (chunk: Buffer) => { body += chunk.toString() })
        req.on('end', () => {
          try {
            const { filename, data, folder } = JSON.parse(body) as {
              filename: string
              data: unknown
              folder?: string
            }
            const subDir = folder ? folder : ''
            const dir = resolve(process.cwd(), 'downloadedjsons', subDir)
            mkdirSync(dir, { recursive: true })
            const safeFilename = filename || `config-${Date.now()}.json`
            writeFileSync(resolve(dir, safeFilename), JSON.stringify(data, null, 2), 'utf-8')
            res.setHeader('Content-Type', 'application/json')
            res.end(JSON.stringify({ success: true, filename: safeFilename, folder: subDir }))
          } catch {
            res.statusCode = 500
            res.end(JSON.stringify({ error: 'Failed to save file' }))
          }
        })
      })
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), saveJsonPlugin()],
})
