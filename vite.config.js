import { defineConfig } from 'vite';
import { cpSync } from 'node:fs';

// Folder `assets/` berada di root proyek agar halaman juga tetap berfungsi
// saat di-host langsung dari root repository (GitHub Pages branch deploy),
// bukan hanya dari hasil build `dist/`.
function copyStaticAssets() {
  return {
    name: 'copy-static-assets',
    closeBundle() {
      cpSync('assets', 'dist/assets', { recursive: true });
    }
  };
}

// base: './' agar semua asset relatif dan aman di-hosting GitHub Pages
// (termasuk saat project dipublish di subpath /repository/).
export default defineConfig({
  base: './',
  publicDir: false,
  plugins: [copyStaticAssets()],
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    assetsInlineLimit: 0
  }
});
