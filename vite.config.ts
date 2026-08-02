import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import {defineConfig, loadEnv} from 'vite';
import faviconPlugin from 'vite-plugin-favicon-generator'

export default defineConfig(({mode}) => {
  const env = loadEnv(mode, '.', '');
  return {
    plugins: [ 
      react(), 
      tailwindcss(),
      faviconPlugin({
      source: 'public/circle-logo.png', // Automatically generates all sizes from this one source
    })
    ],
    define: {
      'process.env.GEMINI_API_KEY': JSON.stringify(env.GEMINI_API_KEY),
    },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, './src'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modifyâfile watching is disabled to prevent flickering during agent edits.
      headers: {
      'Cross-Origin-Opener-Policy': 'same-origin-allow-popups',
      },
      hmr: process.env.DISABLE_HMR !== 'true',
      proxy: {
      "/api": {
        target: "http://localhost:8000",
        changeOrigin: true,
       },
      },
    },
  };
});
