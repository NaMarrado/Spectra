import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

export default defineConfig({
  plugins: [react()],
  base: './',
  define: {
    global: 'globalThis',
  },
  resolve: {
    alias: {
      '@spectra/i18n': path.resolve(__dirname, '../../packages/i18n/src'),
      '@spectra/graph-engine': path.resolve(__dirname, '../../packages/graph-engine/src'),
      '@spectra/node-registry': path.resolve(__dirname, '../../packages/node-registry/src'),
      '@spectra/command-bus': path.resolve(__dirname, '../../packages/command-bus/src'),
      '@spectra/persistence': path.resolve(__dirname, '../../packages/persistence/src'),
      '@spectra/run-recorder': path.resolve(__dirname, '../../packages/run-recorder/src'),
      '@spectra/telemetry': path.resolve(__dirname, '../../packages/telemetry/src'),
    },
  },
})
