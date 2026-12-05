import { fileURLToPath } from 'node:url';
import { defineConfig } from 'astro/config';
export default defineConfig({ srcDir: fileURLToPath(new URL('./', import.meta.url)), outDir: fileURLToPath(new URL('../../.test-dist/', import.meta.url)), publicDir: fileURLToPath(new URL('./public/', import.meta.url)), cacheDir: fileURLToPath(new URL('../../.test-cache/', import.meta.url)), output: 'static', trailingSlash: 'always', vite: { build: { assetsInlineLimit: 0 } } });
