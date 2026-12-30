import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { createReadStream, existsSync, statSync } from 'node:fs'
import { extname, resolve } from 'node:path'

// Ảnh / audio khóa học nằm ở repo Pages (../tienganhhieuhoc.github.io/public).
// Khi chạy dev thì đọc thẳng từ đó để link /public/... hiện giống trên web thật.
const pagesMedia = resolve(__dirname, '../tienganhhieuhoc.github.io')
const mime: Record<string, string> = {
  '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.mp3': 'audio/mpeg',
}
const devMedia = {
  name: 'dev-pages-media',
  configureServer(server: any) {
    server.middlewares.use((req: any, res: any, next: any) => {
      const path = decodeURIComponent((req.url || '').split('?')[0])
      const file = resolve(pagesMedia, '.' + path)
      const type = mime[extname(file)]
      if (!path.startsWith('/public/') || !type || !file.startsWith(resolve(pagesMedia, 'public')) || !existsSync(file)) return next()
      res.setHeader('Content-Type', type)
      res.setHeader('Content-Length', statSync(file).size)
      createReadStream(file).pipe(res)
    })
  },
}

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), devMedia],
  server: {
    host: '0.0.0.0',
    port: 3000,
    strictPort: true,
  },
})
