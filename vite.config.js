import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';

export default defineConfig(({ mode }) => ({
  base: mode === 'production' ? '/papercoaster/' : '/',
  build: {
    // three.js is the bulk of the bundle. 144 kB gzip is the cost of the 3D scene.
    chunkSizeWarningLimit: 650,
    rollupOptions: {
      input: {
        main: fileURLToPath(new URL('index.html', import.meta.url)),
        caseStudy: fileURLToPath(new URL('case-study/index.html', import.meta.url)),
      },
    },
  },
}));
