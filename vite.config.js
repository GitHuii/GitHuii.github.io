import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'

// Trang chính dùng React. Vue và Tailwind chỉ phục vụ /meal.
export default defineConfig({
  plugins: [react(), vue(), tailwindcss()],
  base: '/',
  build: {
    rollupOptions: {
      input: {
        main: fileURLToPath(new URL('./index.html', import.meta.url)),
        meal: fileURLToPath(new URL('./meal/index.html', import.meta.url)),
      },
    },
  },
})
