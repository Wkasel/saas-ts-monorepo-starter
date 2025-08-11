import { defineConfig } from 'tsup';

export default defineConfig({
  entry: ['src/index.ts'],
  format: ['esm'],
  dts: false, // We'll use tsc for declaration files
  clean: true,
  sourcemap: true,
  external: ['react', '@tanstack/react-query', '@app/api-client', '@app/utils'],
  treeshake: true,
  splitting: false,
  minify: false,
  bundle: false,
  skipNodeModulesBundle: true,
  esbuildOptions(options) {
    options.jsx = 'preserve';
  },
});
