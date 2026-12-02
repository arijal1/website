import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const built = new Date().toLocaleDateString('en-AU', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Australia/Sydney' })

export default defineConfig({ plugins: [react()], base: './', define: { __BUILT__: JSON.stringify(built) },
  build: { rollupOptions: { input: { main: 'index.html', now: 'now.html', recipes: 'recipes.html', uses: 'uses.html' } } },
})
