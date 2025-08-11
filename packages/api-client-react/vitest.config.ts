import { defineConfig, mergeConfig } from 'vitest/config';
import viteConfig from '../../vitest.config'; // Import the root config

export default mergeConfig(
  viteConfig, // Extend the root config
  defineConfig({
    test: {
      environment: 'jsdom',
      globals: true,
      setupFiles: ['./src/test-setup.ts'],
      // Specific overrides or additions for @app/api-client tests
      alias: {
        // More specific alias for the exact import path failing
        '@app/utils/errors': new URL('../utils/src/errors.ts', import.meta.url)
          .pathname,
        // Keep a general one too, in case other subpaths are used later
        '@app/utils': new URL('../utils/src', import.meta.url).pathname,
      },
      deps: {
        optimizer: {
          ssr: {
            include: ['@app/utils'],
          },
        },
      },
    },
  }),
);
