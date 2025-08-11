import { defineConfig } from 'tsup';

export default defineConfig({
  entry: ['src/index.tsx'],
  format: ['esm', 'cjs'],
  dts: false, // Disable tsup DTS generation
  splitting: false, // Keep splitting false for simpler DTS bundling initially
  sourcemap: true,
  clean: true, // tsup will clean dist before its JS build
  external: ['react'],
});
