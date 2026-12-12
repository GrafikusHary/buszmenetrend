import { defineConfig } from 'vite';
import { readFileSync } from 'node:fs';
const pkg = JSON.parse(readFileSync('./package.json', 'utf8'));
export default defineConfig({
  base: './',
  define: { __APP_VERSION__: JSON.stringify(pkg.version.replace(/\.0$/, '') + (process.env.APP_BUILD ? '.' + process.env.APP_BUILD : '')) },
  build: { outDir: 'dist', target: 'es2020', chunkSizeWarningLimit: 900 },
});
