import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,        // la API solo permite este origen (CORS)
    strictPort: true,  // si está ocupado, avisa en vez de cambiar de puerto
  },
})
