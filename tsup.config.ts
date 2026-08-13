import { defineConfig } from 'tsup';
import { readFileSync } from 'fs';

const pkg = JSON.parse(readFileSync('./package.json', 'utf-8'));

export default defineConfig([
  // CLI
  {
    entry: ['src/cli/index.ts'],
    format: 'cjs',
    outDir: 'dist/cli',
    clean: true,
    banner: {
      js: '#!/usr/bin/env node',
    },
    define: {
      __VERSION__: JSON.stringify(pkg.version),
    },
    platform: 'node',
    target: 'node18',
  },
  // Library
  {
    entry: ['src/index.ts'],
    format: ['cjs', 'esm'],
    outDir: 'dist',
    dts: true,
    clean: true,
    sourcemap: true,
    esbuildOptions(options) {
      options.loader = {
        '.astro': 'empty',
      };
    },
    external: [/\.astro$/],
  }
]);
