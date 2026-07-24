import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    vue() // <-- Este plugin le enseña a Vite a interpretar archivos .vue
  ],
})