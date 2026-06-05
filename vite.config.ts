import react from '@vitejs/plugin-react-swc'
import { defineConfig } from 'vite'
import viteSvgr from 'vite-plugin-svgr'

export default defineConfig({
  plugins: [react(), viteSvgr()],
  resolve: {
    // Vite 8 resolves the `@/*` paths from tsconfig.json natively.
    tsconfigPaths: true
  },
  server: {
    // Proxy the RICTA whois API in dev to avoid browser CORS.
    // The frontend calls `/ricta/...` and Vite forwards it to the real host.
    proxy: {
      '/ricta': {
        target: 'https://whois.ricta.org.rw',
        changeOrigin: true,
        secure: true,
        rewrite: (path) => path.replace(/^\/ricta/, ''),
      },
    },
  },
})
