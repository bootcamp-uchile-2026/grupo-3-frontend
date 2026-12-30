import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'

export default defineConfig(({ command, mode }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_')
  const apiUrl = env.VITE_API_URL?.trim()
  const isDevServer = command === 'serve'
  const proxy =
    isDevServer && apiUrl
      ? {
          '/api/v1': {
            target: new URL(apiUrl).origin,
            changeOrigin: true,
          },
        }
      : undefined

  return {
    plugins: [react()],
    server: isDevServer ? { proxy } : undefined,
  }
});