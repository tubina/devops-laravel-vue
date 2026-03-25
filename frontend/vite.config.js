import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [vue()],
  server: {
    host: '0.0.0.0', // ISSO É OBRIGATÓRIO NO DOCKER
    port: 5173,
    watch: {
      usePolling: true, // Garante que o Raspberry detecte mudanças nos arquivos
    },
  },
})