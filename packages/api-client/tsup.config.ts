import { defineConfig } from 'tsup';

export default defineConfig({
  entry: ['src/index.ts'], // Assuming src/index.ts is the main entry
  format: ['esm'], // As per your build script
  splitting: true, // As per your build script (--splitting)
  dts: false, // Use separate tsc build for declarations
  sourcemap: true, // Generally good to have
  clean: true,
  external: ['@app/utils'], // As per your build script
});
