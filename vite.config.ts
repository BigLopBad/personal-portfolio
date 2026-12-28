import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    host: "0.0.0.0",
    // Arena proxies previews through a generated e2b.app hostname.
    allowedHosts: true,
  },
})
