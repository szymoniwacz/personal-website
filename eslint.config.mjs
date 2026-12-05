import { defineConfig } from 'eslint/config';
import tseslint from 'typescript-eslint';
import astro from 'eslint-plugin-astro';

export default defineConfig(
  { ignores: ['.ai/**', '.ai-template/**', '.agents/**', '.astro/**', 'dist/**', '.test-dist/**', '.test-cache/**', 'node_modules/**', 'playwright-report/**', 'test-results/**'] },
  ...tseslint.configs.recommended,
  ...astro.configs.recommended,
);
