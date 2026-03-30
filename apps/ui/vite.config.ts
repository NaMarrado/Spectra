import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, path.resolve(__dirname, '../../'), 'SPECTRA_')
  return {
    server: {
      port: parseInt(env.SPECTRA_DEV_PORT, 10),
      strictPort: true,
    },
    plugins: [react()],
  base: './',
  define: {
    global: 'globalThis',
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          'vendor-plotly': ['plotly.js/lib/core', 'plotly.js/lib/scatter', 'plotly.js/lib/bar', 'plotly.js/lib/heatmap', 'plotly.js/lib/contour', 'plotly.js/lib/scatter3d', 'plotly.js/lib/surface', 'plotly.js/lib/mesh3d', 'plotly.js/lib/scattergl', 'react-plotly.js/factory'],
          'vendor-reactflow': ['@xyflow/react'],
          'vendor-react': ['react', 'react-dom', 'zustand'],
        },
      },
    },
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
  }
})
