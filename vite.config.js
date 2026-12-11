import { defineConfig } from 'vite';

// base: './' agar semua asset relatif dan aman di-hosting GitHub Pages
// (termasuk saat project dipublish di subpath /repository/).
export default defineConfig({
  base: './',
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    assetsInlineLimit: 0
  }
});