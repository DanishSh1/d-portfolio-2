import path from 'node:path';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  // GitHub Pages serves the site from this subpath.
  base: '/d-portfolio-2/',
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: { '@': path.resolve(import.meta.dirname, 'src') },
  },
  // Keeps `npm run deploy` and .gitignore pointing at the same folder as before.
  build: { outDir: 'build' },
  server: { port: 3000, open: true },
  test: { environment: 'jsdom', setupFiles: './src/setupTests.js' },
});
